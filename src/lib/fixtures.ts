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

export const outcome = (f: Fixture): "W" | "D" | "L" | null => {
  if (!f.score || f.status !== "finished") return null;
  const [us, them] = f.score;
  return us > them ? "W" : us === them ? "D" : "L";
};
