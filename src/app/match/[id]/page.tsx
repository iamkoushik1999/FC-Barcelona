import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompetitionTag } from "@/components/fixtures/CompetitionTag";
import { LiveScore } from "@/components/match/LiveScore";
import { SharePanel } from "@/components/match/SharePanel";
import { Container } from "@/components/ui/Container";
import { DataNotice } from "@/components/ui/DataNotice";
import { getMatch } from "@/lib/football-data";
import { scoreline, shareText } from "@/lib/fixtures";
import { formatDate, formatKickoff, SITE_URL } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

/** Built on first visit, refreshed every minute (live matches also update client-side). */
export const revalidate = 60;

/**
 * Nothing is pre-built at deploy time: each match page is generated on its first
 * visit and then cached. Keeps deploys to a handful of API calls.
 */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const res = await getMatch(id);
  const f = res.ok ? res.data : undefined;
  if (!f) return {};
  const s = scoreline(f);
  const title =
    f.status === "finished"
      ? `${s.homeName} ${s.homeGoals}–${s.awayGoals} ${s.awayName}`
      : `${s.homeName} vs ${s.awayName}`;
  const description = `${f.competition} · ${f.round} · ${formatDate(f.date, { weekday: "long" })}${f.stadium ? ` · ${f.stadium}` : ""}`;
  const image = `${SITE_URL}/api/share-image/${f.id}/`;
  return {
    title,
    description,
    alternates: { canonical: `/match/${f.id}/` },
    openGraph: {
      title,
      description,
      type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function MatchPage({ params }: Props) {
  const { id } = await params;
  const res = await getMatch(id);
  if (!res.ok) {
    return (
      <Container className="pt-40">
        <DataNotice reason={res.reason} />
      </Container>
    );
  }
  const f = res.data;
  if (!f) notFound();

  const s = scoreline(f);
  const ht = f.halfTimeScore ? scoreline({ ...f, score: f.halfTimeScore }) : undefined;
  const fileName = `${s.homeName}-${s.awayName}-${f.date.slice(0, 10)}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9-]+/g, "-")
    .toLowerCase();

  const facts = [
    ["Date", formatDate(f.date, { weekday: "long" })],
    ["Kick-off", f.timeTbc ? "TBC" : `${formatKickoff(f.date)} CET`],
    ["Venue", f.stadium ?? "—"],
    ...(ht ? [["Half-time", `${ht.homeGoals}–${ht.awayGoals}`]] : []),
    ...(f.referee ? [["Referee", f.referee]] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: `${s.homeName} vs ${s.awayName}`,
    startDate: f.date,
    sport: "Football",
    location: f.stadium ? { "@type": "Place", name: f.stadium } : undefined,
    homeTeam: { "@type": "SportsTeam", name: s.homeName === "Barça" ? "FC Barcelona" : s.homeName },
    awayTeam: { "@type": "SportsTeam", name: s.awayName === "Barça" ? "FC Barcelona" : s.awayName },
    eventStatus:
      f.status === "postponed"
        ? "https://schema.org/EventPostponed"
        : "https://schema.org/EventScheduled",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="grain relative overflow-hidden pt-32 pb-16 sm:pt-40">
        <div aria-hidden className="stripes absolute inset-0 opacity-[0.07]" />
        <Container className="relative">
          <Link
            href="/fixtures/"
            className="text-mist hover:text-chalk font-mono text-xs tracking-[0.18em] uppercase"
          >
            ← Fixtures
          </Link>
          <div className="mt-8 mb-12 flex flex-wrap items-center justify-center gap-3">
            <CompetitionTag competition={f.competition} />
            <span className="text-mist font-mono text-[0.68rem] tracking-widest uppercase">
              {f.round}
            </span>
          </div>
          <h1 className="sr-only">
            {f.status === "finished"
              ? `${s.homeName} ${s.homeGoals}–${s.awayGoals} ${s.awayName}`
              : `${s.homeName} vs ${s.awayName}`}
          </h1>
          <LiveScore initial={f} />
          <dl className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-x-10 gap-y-5 border-t border-white/10 pt-8 text-center">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-mist font-mono text-[0.62rem] tracking-widest uppercase">
                  {k}
                </dt>
                <dd className="font-display mt-1 text-xl font-bold uppercase">{v}</dd>
              </div>
            ))}
          </dl>
          {f.status === "live" && (
            <p className="text-mist/70 mt-6 text-center font-mono text-[0.62rem] tracking-widest uppercase">
              Live scores may run a few minutes behind
            </p>
          )}
        </Container>
      </section>

      {f.status === "finished" && (
        <Container className="pt-16">
          <SharePanel
            url={`${SITE_URL}/match/${f.id}/`}
            text={shareText(f)}
            image={`/api/share-image/${f.id}/`}
            squareImage={`/api/share-image/${f.id}/?format=square`}
            fileName={fileName}
          />
        </Container>
      )}
    </>
  );
}
