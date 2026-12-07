import type { Metadata } from "next";
import { FixtureBrowser } from "@/components/fixtures/FixtureBrowser";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { leagueSnapshot } from "@/data/fixtures";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Fixtures & results 2026/27",
  description:
    "FC Barcelona's 2026/27 fixtures and results across LaLiga, the Champions League and the cups. All kick-off times in CET.",
  alternates: { canonical: "/fixtures/" },
};

export default function FixturesPage() {
  const s = leagueSnapshot;
  return (
    <>
      <PageHero
        eyebrow="Calendari 2026/27"
        title="Fixtures & results"
        catalan="Partits"
        intro="Every match this season. Kick-off times are shown in Barcelona time (CET) — LaLiga usually confirms them two to three weeks out."
      >
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          {[
            ["League position", `${s.position}${s.position === 1 ? "st" : "th"}`],
            ["Points", s.points],
            ["Record", `${s.won}W ${s.drawn}D ${s.lost}L`],
            ["Goal diff.", `+${s.goalsFor - s.goalsAgainst}`],
          ].map(([k, v]) => (
            <div key={k as string}>
              <dt className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">{k}</dt>
              <dd className="font-display text-4xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-mist/70 mt-4 font-mono text-[0.65rem] tracking-widest uppercase">
          Table updated {formatDate(s.updated)}
        </p>
      </PageHero>
      <Container className="pt-16">
        <FixtureBrowser />
      </Container>
    </>
  );
}
