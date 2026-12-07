/** Central knobs for live data. Revalidate values are in seconds. */
export const LIVE = {
  teamId: 81, // FC Barcelona on football-data.org
  leagueCode: "PD", // LaLiga ("Primera Division")
  revalidate: {
    matches: 30, // fixtures, results and the live match
    table: 300,
    squad: 60 * 60 * 12,
    scorers: 60 * 60,
    news: 600,
  },
  /** How often an open browser tab re-checks the match while it's live/imminent. */
  pollMs: 30_000,
} as const;

/** football-data.org seasons are keyed by the year they start in. */
export function currentSeasonYear(now = new Date()) {
  return now.getUTCMonth() >= 6 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
}

export function seasonLabel(year = currentSeasonYear()) {
  return `${year}/${String((year + 1) % 100).padStart(2, "0")}`;
}
