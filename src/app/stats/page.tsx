import type { Metadata } from "next";
import { MeterList, type MeterRow } from "@/components/stats/MeterList";
import { StatTile } from "@/components/stats/StatTile";
import { StatsTable } from "@/components/stats/StatsTable";
import { Container } from "@/components/ui/Container";
import { DataNotice } from "@/components/ui/DataNotice";
import { LiveStamp } from "@/components/ui/LiveStamp";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { seasonLabel } from "@/lib/config";
import { getSquadStats, type SquadStatsRow } from "@/lib/stats";

export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return {
    title: `Player stats ${seasonLabel()}`,
    description: `FC Barcelona's ${seasonLabel()} top scorers and assist leaders in LaLiga and the Champions League — goals, assists and goal contributions for every player.`,
    alternates: { canonical: "/stats/" },
  };
}

const TOP = 8;

function leaderboard(
  rows: SquadStatsRow[],
  value: (r: SquadStatsRow) => number,
  unit: string,
): MeterRow[] {
  return rows
    .map((r) => ({ r, v: value(r) }))
    .filter(({ v }) => v > 0)
    .sort((a, b) => b.v - a.v || b.r.stats.total.goals - a.r.stats.total.goals)
    .slice(0, TOP)
    .map(({ r, v }) => {
      const apps = r.stats.total.apps;
      return {
        key: r.player.slug,
        name: r.player.name,
        href: `/squad/${r.player.slug}/`,
        value: v,
        detail: apps ? `${apps} apps · ${(v / apps).toFixed(2)} ${unit} per game` : undefined,
      };
    });
}

export default async function StatsPage() {
  const data = await getSquadStats();

  return (
    <>
      <PageHero
        eyebrow={`Estadístiques ${seasonLabel()}`}
        title="Player stats"
        catalan="Gols"
        intro="Who's scoring and who's creating — LaLiga and Champions League combined, straight from the data feed."
      >
        {data && (
          <div className="mt-6">
            <LiveStamp at={data.fetchedAt} note="refreshed hourly" />
          </div>
        )}
      </PageHero>

      <Container className="pt-16">
        {!data ? (
          <DataNotice reason="unavailable" />
        ) : (
          <StatsBody rows={data.rows} competitions={data.competitions} />
        )}
      </Container>
    </>
  );
}

function StatsBody({ rows, competitions }: { rows: SquadStatsRow[]; competitions: string[] }) {
  const goals = rows.reduce((n, r) => n + r.stats.total.goals, 0);
  const assists = rows.reduce((n, r) => n + r.stats.total.assists, 0);
  const scorers = rows.filter((r) => r.stats.total.goals > 0).length;
  const top = [...rows].sort((a, b) => b.stats.total.goals - a.stats.total.goals)[0];

  return (
    <>
      <Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
          <StatTile label="Goals" value={goals} sub={competitions.join(" + ")} />
          <StatTile label="Assists" value={assists} />
          <StatTile label="Different scorers" value={scorers} />
          <StatTile
            label="Top scorer"
            value={top?.stats.total.goals ?? 0}
            sub={top ? top.player.name : undefined}
          />
        </dl>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-3">
        <Reveal>
          <MeterList
            title="Goals"
            unit="goals"
            rows={leaderboard(rows, (r) => r.stats.total.goals, "goals")}
          />
        </Reveal>
        <Reveal delay={0.06}>
          <MeterList
            title="Assists"
            unit="assists"
            rows={leaderboard(rows, (r) => r.stats.total.assists, "assists")}
          />
        </Reveal>
        <Reveal delay={0.12}>
          <MeterList
            title="Goals + assists"
            unit="G+A"
            rows={leaderboard(rows, (r) => r.stats.total.goals + r.stats.total.assists, "G+A")}
          />
        </Reveal>
      </div>

      <section className="pt-24">
        <SectionHeading eyebrow="Tots els números" title="Every contributor" />
        <Reveal>
          <StatsTable
            competitions={competitions}
            rows={rows.map((r) => ({
              slug: r.player.slug,
              name: r.player.name,
              number: r.player.number,
              position: r.player.position,
              comps: r.stats.byCompetition,
              goals: r.stats.total.goals,
              assists: r.stats.total.assists,
              penalties: r.stats.total.penalties,
            }))}
          />
        </Reveal>
        <p className="text-mist/70 mt-4 text-xs leading-relaxed">
          Source: football-data.org scorer lists for {competitions.join(" and ")}. The free feed
          only lists players who have scored, so players without a goal aren&apos;t shown and
          minutes, cards and clean sheets aren&apos;t available.
        </p>
      </section>
    </>
  );
}
