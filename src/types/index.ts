export type Position = "Goalkeeper" | "Defender" | "Midfielder" | "Forward";

export interface Player {
  slug: string;
  number: number;
  name: string;
  /** Name printed on the back of the shirt. */
  shirtName: string;
  position: Position;
  role: string;
  nationality: string;
  /** ISO 3166-1 alpha-2 (or "GB-ENG") — used for the flag emoji. */
  countryCode: string;
  born?: string; // YYYY-MM-DD
  joined: number;
  fromAcademy?: boolean;
  captain?: boolean;
  bio: string;
}

export type Competition = "LaLiga" | "Champions League" | "Copa del Rey" | "Supercopa";

export interface Fixture {
  id: string;
  competition: Competition;
  round: string;
  /** ISO string in UTC. Omit the time part when kick-off is TBC. */
  date: string;
  timeTbc?: boolean;
  opponent: string;
  /** Three-letter short code, shown in the opponent badge. */
  opponentShort: string;
  venue: "home" | "away";
  stadium: string;
  /** Present once the match is played: [Barça, opponent]. */
  score?: [number, number];
  note?: string;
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

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: "Match" | "Transfers" | "Club" | "Analysis" | "History";
  readingTime: number;
  /** Key of the generated artwork to use as cover. */
  cover: "stadium" | "stripes" | "trophy" | "pitch" | "night";
  body: string[];
}
