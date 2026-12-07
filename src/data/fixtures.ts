import type { Fixture } from "@/types";

/**
 * 2026/27 fixtures & results.
 *
 * Add a `score` once a match is played — everything else on the site
 * (next-match countdown, form guide, ticker) updates automatically.
 * Dates are stored in UTC. CET = UTC+1 in winter.
 */
export const fixtures: Fixture[] = [
  {
    id: "atm-fcb-2026-11-09",
    competition: "LaLiga",
    round: "Matchday 12",
    date: "2026-11-09T20:00:00Z",
    opponent: "Atlético de Madrid",
    opponentShort: "ATM",
    venue: "away",
    stadium: "Riyadh Air Metropolitano",
    score: [2, 1],
    note: "Top-of-the-table clash won in Madrid — the gap to second grows to five.",
  },
  {
    id: "fcb-cel-2026-12-06",
    competition: "LaLiga",
    round: "Matchday 15",
    date: "2026-12-06",
    timeTbc: true,
    opponent: "Celta de Vigo",
    opponentShort: "CEL",
    venue: "home",
    stadium: "Spotify Camp Nou",
  },
  {
    id: "fcb-mci-2026-12-08",
    competition: "Champions League",
    round: "League phase · MD6",
    date: "2026-12-08T20:00:00Z",
    opponent: "Manchester City",
    opponentShort: "MCI",
    venue: "home",
    stadium: "Spotify Camp Nou",
  },
  {
    id: "mal-fcb-2026-12-13",
    competition: "LaLiga",
    round: "Matchday 16",
    date: "2026-12-13",
    timeTbc: true,
    opponent: "Málaga CF",
    opponentShort: "MAL",
    venue: "away",
    stadium: "La Rosaleda",
  },
  {
    id: "fcb-rso-2026-12-20",
    competition: "LaLiga",
    round: "Matchday 17",
    date: "2026-12-20",
    timeTbc: true,
    opponent: "Real Sociedad",
    opponentShort: "RSO",
    venue: "home",
    stadium: "Spotify Camp Nou",
  },
];

/** League snapshot — update after each matchday. */
export const leagueSnapshot = {
  updated: "2026-11-09",
  position: 1,
  played: 12,
  won: 11,
  drawn: 0,
  lost: 1,
  goalsFor: 48,
  goalsAgainst: 13,
  points: 33,
  biggestWin: "Barça 7–2 Racing Santander",
  note: "Longest winning run of the LaLiga season so far: 9 matches.",
};

const byDate = (a: Fixture, b: Fixture) => +new Date(a.date) - +new Date(b.date);

/** Everything that isn't upcoming — played matches, plus past ones still awaiting a score. */
export const getResults = (now = new Date()) => {
  const upcoming = new Set(getUpcoming(now).map((f) => f.id));
  return fixtures
    .filter((f) => !upcoming.has(f.id))
    .sort(byDate)
    .reverse();
};

/** Matches without a score, kicking off today or later. */
export const getUpcoming = (now = new Date()) => {
  const startOfToday = new Date(now);
  startOfToday.setUTCHours(0, 0, 0, 0);
  return fixtures.filter((f) => !f.score && new Date(f.date) >= startOfToday).sort(byDate);
};

export const getOutcome = (f: Fixture): "W" | "D" | "L" | null => {
  if (!f.score) return null;
  const [us, them] = f.score;
  return us > them ? "W" : us === them ? "D" : "L";
};
