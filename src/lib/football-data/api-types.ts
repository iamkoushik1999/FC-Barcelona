/** Raw football-data.org v4 shapes — only the fields we read. */

export interface FDTeamRef {
  id: number;
  name: string | null;
  shortName: string | null;
  tla: string | null;
  crest: string | null;
}

export interface FDMatch {
  id: number;
  utcDate: string;
  status:
    | "SCHEDULED"
    | "TIMED"
    | "IN_PLAY"
    | "PAUSED"
    | "FINISHED"
    | "SUSPENDED"
    | "POSTPONED"
    | "CANCELLED"
    | "AWARDED";
  matchday: number | null;
  stage: string | null;
  venue?: string | null;
  competition: { id: number; name: string; code: string; emblem: string | null };
  homeTeam: FDTeamRef;
  awayTeam: FDTeamRef;
  score: {
    winner: string | null;
    fullTime: { home: number | null; away: number | null };
    halfTime?: { home: number | null; away: number | null };
  };
  /** Not provided on the free plan; used when present. */
  minute?: number | null;
  referees?: { name: string; type?: string }[];
}

export interface FDMatchesResponse {
  matches: FDMatch[];
}

export interface FDStandingsResponse {
  standings: {
    type: "TOTAL" | "HOME" | "AWAY";
    table: {
      position: number;
      team: FDTeamRef;
      playedGames: number;
      form: string | null;
      won: number;
      draw: number;
      lost: number;
      points: number;
      goalsFor: number;
      goalsAgainst: number;
      goalDifference: number;
    }[];
  }[];
}

export interface FDPerson {
  id: number;
  name: string;
  position?: string | null;
  dateOfBirth?: string | null;
  nationality?: string | null;
  shirtNumber?: number | null;
  contract?: { start?: string | null; until?: string | null } | null;
}

export interface FDTeamResponse {
  id: number;
  name: string;
  coach?: FDPerson | null;
  squad?: FDPerson[];
}

export interface FDScorersResponse {
  scorers: {
    player: { id: number; name: string };
    team: { id: number };
    goals: number;
    assists: number | null;
    penalties: number | null;
    playedMatches: number | null;
  }[];
}
