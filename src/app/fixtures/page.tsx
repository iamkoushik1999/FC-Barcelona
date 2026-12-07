import type { Metadata } from "next";
import { FixtureBrowser } from "@/components/fixtures/FixtureBrowser";
import { StandingsTable } from "@/components/table/StandingsTable";
import { Container } from "@/components/ui/Container";
import { DataNotice } from "@/components/ui/DataNotice";
import { LiveStamp } from "@/components/ui/LiveStamp";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { seasonLabel } from "@/lib/config";
import { getMatches, getTable } from "@/lib/football-data";
import { ordinal } from "@/lib/utils";

export const revalidate = 60;

export function generateMetadata(): Metadata {
  return {
    title: `Fixtures, results & LaLiga table ${seasonLabel()}`,
    description: `FC Barcelona's ${seasonLabel()} fixtures and results across LaLiga and Europe, plus the live LaLiga table. Kick-off times in CET.`,
    alternates: { canonical: "/fixtures/" },
  };
}

export default async function FixturesPage() {
  const [matches, table] = await Promise.all([getMatches(), getTable()]);
  const b = table.ok ? table.data.find((r) => r.isBarca) : undefined;

  return (
    <>
      <PageHero
        eyebrow={`Calendari ${seasonLabel()}`}
        title="Fixtures & results"
        catalan="Partits"
        intro="Every match this season, live from the data feed. Kick-off times shown in Barcelona time (CET)."
      >
        {b && (
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {[
              ["League position", ordinal(b.position)],
              ["Points", b.points],
              ["Record", `${b.won}W ${b.drawn}D ${b.lost}L`],
              ["Goal diff.", b.goalDifference > 0 ? `+${b.goalDifference}` : b.goalDifference],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
                  {k}
                </dt>
                <dd className="font-display text-4xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {matches.ok && (
          <div className="mt-6">
            <LiveStamp at={matches.fetchedAt} note="scores may lag a few minutes" />
          </div>
        )}
      </PageHero>

      <Container className="pt-16">
        {matches.ok ? (
          <FixtureBrowser fixtures={matches.data} />
        ) : (
          <DataNotice reason={matches.reason} />
        )}
      </Container>

      <Container as="section" className="pt-24">
        <SectionHeading eyebrow="Classificació" title="LaLiga table" />
        {table.ok ? <StandingsTable rows={table.data} /> : <DataNotice reason={table.reason} />}
      </Container>
    </>
  );
}
