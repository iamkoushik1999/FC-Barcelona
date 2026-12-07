import "server-only";

import { cache } from "react";
import { getScorers, getSquad } from "@/lib/football-data";
import type { Player, PlayerStats, Scorer, StatLine } from "@/types";

/** Competitions whose scorer lists the free plan includes. Order = display order. */
const COMPETITIONS = [
  { code: "PD", label: "LaLiga" },
  { code: "CL", label: "Champions League" },
] as const;

const normalise = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const add = (a: StatLine, b: StatLine): StatLine => ({
  goals: a.goals + b.goals,
  assists: a.assists + b.assists,
  penalties: a.penalties + b.penalties,
  // Appearances are only known per competition list; only sum when both are known.
  apps: a.apps !== undefined && b.apps !== undefined ? a.apps + b.apps : undefined,
});

export interface SquadStatsRow {
  player: Player;
  stats: PlayerStats;
}

export interface SquadStats {
  rows: SquadStatsRow[];
  competitions: string[];
  fetchedAt: string;
}

/**
 * Season goal contributions for every squad player who appears in at least one
 * competition's scorer list. Players are matched by provider id, falling back to
 * name for the editorial (fallback) squad.
 */
export const getSquadStats = cache(async (): Promise<SquadStats | null> => {
  const [squad, ...lists] = await Promise.all([
    getSquad(),
    ...COMPETITIONS.map((c) => getScorers(c.code)),
  ]);

  const available = COMPETITIONS.map((c, i) => ({ ...c, res: lists[i] })).filter(
    (c): c is typeof c & { res: { ok: true; data: Scorer[]; fetchedAt: string } } => c.res.ok,
  );
  if (!available.length) return null;

  const rows: SquadStatsRow[] = [];
  for (const player of squad.players) {
    const byCompetition: Record<string, StatLine> = {};
    for (const c of available) {
      const line = c.res.data.find((s) =>
        player.id ? s.playerId === player.id : normalise(s.name) === normalise(player.name),
      );
      if (line) {
        byCompetition[c.label] = {
          goals: line.goals,
          assists: line.assists,
          penalties: line.penalties,
          apps: line.apps,
        };
      }
    }
    const lines = Object.values(byCompetition);
    if (!lines.length) continue;
    // If the player is missing from a competition's list, their apps there are unknown.
    const total = lines.reduce(add);
    if (lines.length < available.length) total.apps = undefined;
    rows.push({ player, stats: { byCompetition, total } });
  }

  return {
    rows,
    competitions: available.map((c) => c.label),
    fetchedAt: available.map((c) => c.res.fetchedAt).sort()[0],
  };
});

export const getPlayerStats = async (slug: string) => {
  const all = await getSquadStats();
  if (!all) return { available: false as const };
  const row = all.rows.find((r) => r.player.slug === slug);
  const rank = (key: "goals" | "assists") =>
    row ? 1 + all.rows.filter((r) => r.stats.total[key] > row.stats.total[key]).length : undefined;
  return {
    available: true as const,
    stats: row?.stats,
    competitions: all.competitions,
    goalsRank: row && row.stats.total.goals > 0 ? rank("goals") : undefined,
    assistsRank: row && row.stats.total.assists > 0 ? rank("assists") : undefined,
    fetchedAt: all.fetchedAt,
  };
};
