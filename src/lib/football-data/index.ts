import "server-only";

import { cache } from "react";
import { coachProfile, profiles, type Profile } from "@/data/players";
import { currentSeasonYear, LIVE } from "@/lib/config";
import { slugify } from "@/lib/utils";
import type {
  Fixture,
  Live,
  MatchStatus,
  Player,
  Position,
  Scorer,
  Squad,
  StandingRow,
} from "@/types";
import type {
  FDMatch,
  FDMatchesResponse,
  FDPerson,
  FDScorersResponse,
  FDStandingsResponse,
  FDTeamResponse,
} from "./api-types";
import { fdGet, FootballDataError } from "./client";

/* ------------------------------------------------------------------ helpers */

/**
 * Permanent problems (no key, resource not in the plan) become a `Live` failure
 * that pages render as a notice. Temporary ones (rate limit, timeout, 5xx) are
 * re-thrown on purpose: when a background ISR refresh throws, Next keeps serving
 * the last good page instead of caching an error state.
 */
async function live<T>(load: () => Promise<T>): Promise<Live<T>> {
  try {
    return { ok: true, data: await load(), fetchedAt: new Date().toISOString() };
  } catch (err) {
    const fd = err instanceof FootballDataError ? err : undefined;
    console.error("[football-data]", err instanceof Error ? err.message : err);
    if (fd && !process.env.FOOTBALL_DATA_API_KEY) return { ok: false, reason: "missing-key" };
    if (fd && (fd.status === 401 || fd.status === 403)) return { ok: false, reason: "not-in-plan" };
    // At build time there's no "last good page" to fall back on, and failing the whole
    // deploy over a rate limit would be worse — render the notice; ISR refreshes it in ~1 min.
    if (process.env.NEXT_PHASE === "phase-production-build")
      return { ok: false, reason: "unavailable" };
    throw err;
  }
}

const COMPETITIONS: Record<string, string> = {
  PD: "LaLiga",
  CL: "Champions League",
  CDR: "Copa del Rey",
  SSC: "Supercopa",
};

const STATUS: Record<FDMatch["status"], MatchStatus> = {
  SCHEDULED: "scheduled",
  TIMED: "scheduled",
  IN_PLAY: "live",
  PAUSED: "live",
  SUSPENDED: "live",
  FINISHED: "finished",
  AWARDED: "finished",
  POSTPONED: "postponed",
  CANCELLED: "cancelled",
};

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .split("_")
    .map((w) => w[0]?.toUpperCase() + w.slice(1))
    .join(" ");

function roundLabel(m: FDMatch) {
  const stage = m.stage ?? "";
  if (stage === "REGULAR_SEASON") return m.matchday ? `Matchday ${m.matchday}` : "League";
  const base = stage ? titleCase(stage) : "";
  return m.matchday && /LEAGUE|GROUP/.test(stage) ? `${base} · MD${m.matchday}` : base;
}

function toFixture(m: FDMatch): Fixture {
  const home = m.homeTeam.id === LIVE.teamId;
  const opp = home ? m.awayTeam : m.homeTeam;
  const us = home ? m.homeTeam : m.awayTeam;
  const status = STATUS[m.status] ?? "scheduled";
  const { home: h, away: a } = m.score.fullTime;
  const hasScore = h !== null && a !== null && (status === "live" || status === "finished");
  // At kick-off the API may still report null; a live match is 0–0 until told otherwise.
  const live = status === "live";
  const ht = m.score.halfTime;
  const ours = <T>(x: T, y: T): [T, T] => (home ? [x, y] : [y, x]);

  return {
    id: String(m.id),
    competition: COMPETITIONS[m.competition.code] ?? m.competition.name,
    competitionCode: m.competition.code,
    round: roundLabel(m),
    date: m.utcDate,
    status,
    // "SCHEDULED" (vs "TIMED") means the kick-off time isn't fixed; the API sends midnight UTC.
    timeTbc: m.status === "SCHEDULED",
    opponent: opp.shortName ?? opp.name ?? "TBD",
    opponentShort: opp.tla ?? (opp.shortName ?? "TBD").slice(0, 3).toUpperCase(),
    opponentCrest: opp.crest ?? undefined,
    barcaCrest: us.crest ?? undefined,
    venue: home ? "home" : "away",
    stadium: m.venue ?? (home ? "Spotify Camp Nou" : undefined),
    score: hasScore ? ours(h!, a!) : live ? [0, 0] : undefined,
    halfTimeScore:
      ht && ht.home !== null && ht.away !== null && status === "finished"
        ? ours(ht.home, ht.away)
        : undefined,
    halfTime: live && m.status === "PAUSED",
    minute: live && m.minute ? m.minute : undefined,
    referee: m.referees?.find((r) => !r.type || r.type === "REFEREE")?.name,
  };
}

const normalise = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function findProfile(name: string): Profile | undefined {
  const n = normalise(name);
  return profiles.find(
    (p) => normalise(p.name) === n || p.aliases?.some((a) => normalise(a) === n),
  );
}

function toPosition(raw?: string | null): Position {
  const p = (raw ?? "").toLowerCase();
  if (p.includes("keeper")) return "Goalkeeper";
  if (p.includes("back") || p.includes("defen")) return "Defender";
  if (p.includes("midfield")) return "Midfielder";
  return "Forward";
}

function toPlayer(person: FDPerson): Player {
  const profile = findProfile(person.name);
  const position = profile?.position ?? toPosition(person.position);
  const joined = person.contract?.start ? Number(person.contract.start.slice(0, 4)) : undefined;
  return {
    id: person.id,
    slug: profile?.slug ?? slugify(person.name),
    name: profile?.name ?? person.name,
    shirtName: profile?.shirtName ?? person.name.split(" ").slice(-1)[0],
    number: person.shirtNumber ?? profile?.number,
    position,
    // The API mixes broad groups ("Defence") with specific roles ("Left Winger"); only keep the specific ones.
    role:
      profile?.role ??
      (person.position && !/^(goalkeeper|defence|midfield|offence)$/i.test(person.position)
        ? person.position
        : position),
    nationality: person.nationality ?? profile?.nationality ?? "",
    born: person.dateOfBirth ?? profile?.born,
    joined: profile?.joined ?? joined,
    fromAcademy: profile?.fromAcademy,
    captain: profile?.captain,
    bio: profile?.bio,
  };
}

/* ------------------------------------------------------------------ queries */

/** Every Barça match this season, oldest first. */
export const getMatches = cache(() =>
  live(async () => {
    const res = await fdGet<FDMatchesResponse>(
      `/teams/${LIVE.teamId}/matches?season=${currentSeasonYear()}`,
      LIVE.revalidate.matches,
    );
    return res.matches.map(toFixture).sort((a, b) => +new Date(a.date) - +new Date(b.date));
  }),
);

export const getTable = cache(() =>
  live(async () => {
    const res = await fdGet<FDStandingsResponse>(
      `/competitions/${LIVE.leagueCode}/standings`,
      LIVE.revalidate.table,
    );
    const total = res.standings.find((s) => s.type === "TOTAL") ?? res.standings[0];
    return total.table.map((r): StandingRow => ({
      position: r.position,
      team: r.team.name ?? "",
      teamShort: r.team.shortName ?? r.team.name ?? "",
      tla: r.team.tla ?? "",
      crest: r.team.crest ?? undefined,
      isBarca: r.team.id === LIVE.teamId,
      played: r.playedGames,
      won: r.won,
      drawn: r.draw,
      lost: r.lost,
      goalsFor: r.goalsFor,
      goalsAgainst: r.goalsAgainst,
      goalDifference: r.goalDifference,
      points: r.points,
      form: (r.form ?? "")
        .split(",")
        .filter((x): x is "W" | "D" | "L" => x === "W" || x === "D" || x === "L"),
    }));
  }),
);

/**
 * Squad from the API. Squads are not part of football-data.org's free plan, so
 * when the API refuses (or returns an empty squad) we fall back to our profiles
 * and say so in the UI.
 */
export const getSquad = cache(async (): Promise<Squad> => {
  const res = await live(() =>
    fdGet<FDTeamResponse>(`/teams/${LIVE.teamId}`, LIVE.revalidate.squad),
  );
  const fallback: Squad = {
    players: profiles.map(({ aliases, ...p }) => p),
    coach: coachProfile,
    source: "fallback",
  };
  if (!res.ok || !res.data.squad?.length) return fallback;

  const coachName = res.data.coach?.name;
  return {
    players: res.data.squad.map(toPlayer),
    coach:
      coachName && normalise(coachName) !== normalise(coachProfile.name)
        ? { name: coachName, nationality: res.data.coach?.nationality ?? undefined }
        : coachProfile,
    source: "live",
  };
});

export const getPlayer = async (slug: string) =>
  (await getSquad()).players.find((p) => p.slug === slug);

/**
 * Barça players in a competition's scorer list (goals, assists, penalties,
 * appearances). The list only includes players with at least one goal.
 */
export const getScorers = cache((competition: string = LIVE.leagueCode) =>
  live(async () => {
    const res = await fdGet<FDScorersResponse>(
      `/competitions/${competition}/scorers?limit=100`,
      LIVE.revalidate.scorers,
    );
    return res.scorers
      .filter((s) => s.team.id === LIVE.teamId)
      .map((s): Scorer => ({
        playerId: s.player.id,
        name: s.player.name,
        goals: s.goals,
        assists: s.assists ?? 0,
        penalties: s.penalties ?? 0,
        apps: s.playedMatches ?? undefined,
      }));
  }),
);

/** One match by id, from the cached season list (no extra API call). */
export const getMatch = async (id: string) => {
  const res = await getMatches();
  return res.ok ? { ...res, data: res.data.find((f) => f.id === id) } : res;
};
