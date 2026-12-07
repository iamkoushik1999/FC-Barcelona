/**
 * Domain types used by the UI. API responses are mapped into these shapes in
 * `src/lib/football-data` and `src/lib/news`, so components never depend on a
 * specific provider and a paid API can be swapped in by writing a new adapter.
 */

export type Position = "Goalkeeper" | "Defender" | "Midfielder" | "Forward";

export interface Player {
  /** Data-provider id, when the player comes from the live squad. */
  id?: number;
  slug: string;
  name: string;
  /** Name printed on the back of the shirt. */
  shirtName: string;
  number?: number;
  position: Position;
  /** Finer-grained role, e.g. "Right winger". */
  role: string;
  nationality: string;
  born?: string; // YYYY-MM-DD
  joined?: number;
  fromAcademy?: boolean;
  captain?: boolean;
  bio?: string;
}

export interface Coach {
  name: string;
  nationality?: string;
  since?: number;
  bio?: string;
}

export interface Squad {
  players: Player[];
  coach: Coach;
  /** "live" = from the API; "fallback" = API unavailable on this plan, our own records. */
  source: "live" | "fallback";
}

export type MatchStatus = "scheduled" | "live" | "finished" | "postponed" | "cancelled";

export interface Fixture {
  id: string;
  competition: string;
  competitionCode: string;
  round: string;
  /** ISO string in UTC. */
  date: string;
  status: MatchStatus;
  /** Date is set but LaLiga hasn't confirmed the kick-off time yet. */
  timeTbc?: boolean;
  opponent: string;
  opponentShort: string;
  opponentCrest?: string;
  barcaCrest?: string;
  venue: "home" | "away";
  stadium?: string;
  /** Present once the match has started: [Barça, opponent]. */
  score?: [number, number];
  /** Half-time score, Barça first. */
  halfTimeScore?: [number, number];
  /** Live only: true during the interval. */
  halfTime?: boolean;
  /** Live only, and only on API plans that provide it. */
  minute?: number;
  referee?: string;
}

export interface StandingRow {
  position: number;
  team: string;
  teamShort: string;
  tla: string;
  crest?: string;
  isBarca: boolean;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ("W" | "D" | "L")[];
}

/** One player's line in a competition's scorer list (only players with ≥1 goal appear). */
export interface Scorer {
  playerId: number;
  name: string;
  goals: number;
  assists: number;
  penalties: number;
  apps?: number;
}

export interface StatLine {
  goals: number;
  assists: number;
  penalties: number;
  apps?: number;
}

export interface PlayerStats {
  /** Keyed by competition label, e.g. "LaLiga", "Champions League". */
  byCompetition: Record<string, StatLine>;
  total: StatLine;
}

export interface NewsItem {
  id: string;
  title: string;
  link: string;
  source: string;
  date: string;
  excerpt?: string;
  image?: string;
}

export interface Transfer {
  player: string;
  position: string;
  club: string;
  type: "Permanent" | "Loan" | "Free" | "Promoted" | "End of contract";
  fee?: string;
  date: string;
  note?: string;
}

export interface Season {
  season: string;
  league: number;
  points?: number;
  coach: string;
  topScorer: string;
  goals?: number;
  honours: string[];
  note?: string;
}

/** Wraps any live data so pages can tell "empty" apart from "couldn't load". */
export type Live<T> = { ok: true; data: T; fetchedAt: string } | { ok: false; reason: string };
