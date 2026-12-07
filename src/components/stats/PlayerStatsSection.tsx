import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { StatTile } from "@/components/stats/StatTile";
import { seasonLabel } from "@/lib/config";
import { getTable } from "@/lib/football-data";
import { getPlayerStats } from "@/lib/stats";
import { ordinal } from "@/lib/utils";
import type { Player } from "@/types";

const perGame = (n: number, apps?: number) => (apps ? (n / apps).toFixed(2) : undefined);

/** "Season stats" block on a player page. */
export async function PlayerStatsSection({ player }: { player: Player }) {
  const [res, table] = await Promise.all([getPlayerStats(player.slug), getTable()]);
  if (!res.available) return null;

  const { stats, competitions, goalsRank, assistsRank } = res;
  const first = player.name.split(" ")[0];

  return (
    <section aria-labelledby="stats-title" className="pt-20">
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="eyebrow mb-3">Estadístiques {seasonLabel()}</p>
          <h2 id="stats-title" className="text-5xl font-extrabold">
            Season stats
          </h2>
        </div>
        <Link
          href="/stats/"
          className="text-mist hover:text-chalk font-mono text-xs tracking-[0.18em] uppercase"
        >
          Squad leaderboard →
        </Link>
      </Reveal>

      {!stats ? (
        <Reveal>
          <p className="text-mist max-w-2xl rounded-2xl border border-dashed border-white/15 p-6 text-sm leading-relaxed">
            No goals recorded for {first} in {competitions.join(" or ")} yet this season. The free
            data feed only tracks players who have scored, so appearances, minutes and defensive
            numbers aren&apos;t available here.
          </p>
        </Reveal>
      ) : (
        <>
          <Reveal>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
              <StatTile
                label="Goals"
                value={stats.total.goals}
                sub={goalsRank ? `${ordinal(goalsRank)} in the squad` : undefined}
              />
              <StatTile
                label="Assists"
                value={stats.total.assists}
                sub={assistsRank ? `${ordinal(assistsRank)} in the squad` : undefined}
              />
              <StatTile
                label="Goal contributions"
                value={stats.total.goals + stats.total.assists}
              />
              <StatTile
                label="Penalties scored"
                value={stats.total.penalties}
                sub={
                  stats.total.goals
                    ? `${stats.total.goals - stats.total.penalties} from open play / set pieces`
                    : undefined
                }
              />
            </dl>
          </Reveal>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Reveal delay={0.05}>
              <div
                className="overflow-x-auto rounded-2xl border border-white/10"
                data-lenis-prevent
              >
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">
                    {player.name} — goals, assists and appearances by competition
                  </caption>
                  <thead className="text-mist bg-white/[0.04] font-mono text-[0.62rem] tracking-widest whitespace-nowrap uppercase">
                    <tr>
                      <th className="px-5 py-3 font-medium">Competition</th>
                      <th className="px-3 py-3 text-center font-medium">Apps</th>
                      <th className="px-3 py-3 text-center font-medium">Goals</th>
                      <th className="px-3 py-3 text-center font-medium">Assists</th>
                      <th className="px-5 py-3 text-center font-medium">G+A / game</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {competitions.map((c) => {
                      const l = stats.byCompetition[c];
                      return (
                        <tr key={c}>
                          <td className="px-5 py-3 font-medium">{c}</td>
                          <td className="text-mist px-3 py-3 text-center tabular-nums">
                            {l?.apps ?? "—"}
                          </td>
                          <td className="font-display px-3 py-3 text-center text-xl font-bold tabular-nums">
                            {l?.goals ?? 0}
                          </td>
                          <td className="font-display px-3 py-3 text-center text-xl font-bold tabular-nums">
                            {l?.assists ?? 0}
                          </td>
                          <td className="text-mist px-5 py-3 text-center tabular-nums">
                            {l ? (perGame(l.goals + l.assists, l.apps) ?? "—") : "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <LeagueShare
                goals={stats.byCompetition.LaLiga?.goals ?? 0}
                teamGoals={table.ok ? table.data.find((r) => r.isBarca)?.goalsFor : undefined}
                first={first}
              />
            </Reveal>
          </div>

          <p className="text-mist/70 mt-4 text-xs">
            Source: football-data.org scorer lists, refreshed hourly. Appearances shown as “—” where
            the feed doesn&apos;t list the player for that competition.
          </p>
        </>
      )}
    </section>
  );
}

/** Meter: the player's share of Barça's LaLiga goals. */
function LeagueShare({
  goals,
  teamGoals,
  first,
}: {
  goals: number;
  teamGoals?: number;
  first: string;
}) {
  if (!teamGoals) return null;
  const pct = Math.round((goals / teamGoals) * 100);
  return (
    <div className="h-full rounded-2xl border border-white/10 p-6">
      <p className="text-mist font-mono text-[0.65rem] tracking-[0.18em] uppercase">
        Share of Barça&apos;s LaLiga goals
      </p>
      <p className="font-display mt-2 text-6xl leading-none font-extrabold tabular-nums">{pct}%</p>
      <div
        role="meter"
        aria-valuemin={0}
        aria-valuemax={teamGoals}
        aria-valuenow={goals}
        aria-label={`${goals} of ${teamGoals} LaLiga goals`}
        className="mt-5 h-2.5 rounded-full bg-[#c99212]/12"
      >
        <div
          className="bg-senyera-deep h-full rounded-full"
          style={{ width: `${Math.max(pct, goals ? 2 : 0)}%` }}
        />
      </div>
      <p className="text-mist mt-3 text-sm">
        {first} has scored {goals} of the team&apos;s {teamGoals} league goals.
      </p>
    </div>
  );
}
