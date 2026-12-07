import type { Fixture } from "@/types";

/** Pure helpers shared by server and client components. */

export const splitFixtures = (all: Fixture[]) => ({
  live: all.filter((f) => f.status === "live"),
  upcoming: all.filter((f) => f.status === "scheduled" || f.status === "postponed"),
  results: all.filter((f) => f.status === "finished").reverse(),
});

/** The match to feature: a live one, otherwise the next scheduled one. */
export const featuredMatch = (all: Fixture[]) =>
  all.find((f) => f.status === "live") ?? all.find((f) => f.status === "scheduled");

/** A match that finished within the last few hours — still worth shouting about. */
export const recentResult = (all: Fixture[], now = Date.now(), hours = 4) =>
  [...all].reverse().find(
    (f) => f.status === "finished" && now - +new Date(f.date) < (hours + 2) * 3_600_000, // +2h ≈ match length
  );

export const outcome = (f: Fixture): "W" | "D" | "L" | null => {
  if (!f.score || f.status !== "finished") return null;
  const [us, them] = f.score;
  return us > them ? "W" : us === them ? "D" : "L";
};

/** "HT", "67'" or "Live" — never more precise than the data allows. */
export const liveLabel = (f: Fixture) =>
  f.halfTime ? "Half-time" : f.minute ? `${f.minute}'` : "Live";

/** Home team first, as scores are conventionally written. */
export function scoreline(f: Fixture) {
  const home = f.venue === "home";
  const [us, them] = f.score ?? [0, 0];
  return {
    homeName: home ? "Barça" : f.opponent,
    awayName: home ? f.opponent : "Barça",
    homeCrest: home ? f.barcaCrest : f.opponentCrest,
    awayCrest: home ? f.opponentCrest : f.barcaCrest,
    homeGoals: home ? us : them,
    awayGoals: home ? them : us,
  };
}

export function shareText(f: Fixture) {
  const s = scoreline(f);
  const verdict = outcome(f) === "W" ? " Força Barça! 🔵🔴" : "";
  return `FT: ${s.homeName} ${s.homeGoals}–${s.awayGoals} ${s.awayName} · ${f.competition}, ${f.round}.${verdict}`;
}
