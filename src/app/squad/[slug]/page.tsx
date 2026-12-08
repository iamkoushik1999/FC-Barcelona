import type { Metadata } from "next";
import Link from "next/link";
import { PlayerStatsSection } from "@/components/stats/PlayerStatsSection";
import { notFound } from "next/navigation";
import { ShirtArt } from "@/components/art/ShirtArt";
import { PlayerCard } from "@/components/squad/PlayerCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getPlayer, getSquad } from "@/lib/football-data";
import { ageOn, formatDate, nationTag, SITE_URL } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

/** Pages are built on first visit and refreshed hourly, so new signings get a page automatically. */
export const revalidate = 3600;

/**
 * Not pre-built at deploy: each player page loads stats from the API, and 30+
 * pages at once would burn the free plan's rate limit. Built on first visit,
 * then cached.
 */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPlayer((await params).slug);
  if (!p) return {};
  return {
    title: p.number ? `${p.name} · #${p.number}` : p.name,
    description: `${p.name}${p.number ? `, FC Barcelona's No. ${p.number}` : " of FC Barcelona"}. ${p.role}${p.nationality ? ` from ${p.nationality}` : ""}.${p.bio ? ` ${p.bio.split(". ")[0]}.` : ""}`,
    alternates: { canonical: `/squad/${p.slug}/` },
  };
}

export default async function PlayerPage({ params }: Props) {
  const p = await getPlayer((await params).slug);
  if (!p) notFound();
  const { players } = await getSquad();

  const sorted = [...players].sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
  const idx = sorted.findIndex((x) => x.slug === p.slug);
  const prev = sorted[(idx - 1 + sorted.length) % sorted.length];
  const next = sorted[(idx + 1) % sorted.length];
  const teammates = players
    .filter((x) => x.position === p.position && x.slug !== p.slug)
    .slice(0, 4);

  const facts: [string, string][] = [
    ["Position", p.role],
    ["Nationality", p.nationality ? `${p.nationality} (${nationTag(p.nationality)})` : "—"],
    ...(p.born
      ? ([["Born", `${formatDate(p.born)} (${ageOn(p.born)})`]] as [string, string][])
      : []),
    ...(p.joined ? ([["At Barça since", String(p.joined)]] as [string, string][]) : []),
    ["Pathway", p.fromAcademy ? "La Masia graduate" : "Signed"],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    nationality: p.nationality,
    ...(p.born && { birthDate: p.born }),
    jobTitle: `Footballer (${p.position})`,
    memberOf: { "@type": "SportsTeam", name: "FC Barcelona" },
    url: `${SITE_URL}/squad/${p.slug}/`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="grain relative overflow-hidden pt-32 pb-16 sm:pt-40">
        <div aria-hidden className="stripes absolute inset-0 opacity-[0.07]" />
        <span
          aria-hidden
          className="font-display pointer-events-none absolute top-16 -right-6 text-[40vw] leading-none font-extrabold text-white/[0.04] sm:text-[30rem]"
        >
          {p.number}
        </span>
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Link
              href="/squad/"
              className="text-mist hover:text-chalk font-mono text-xs tracking-[0.18em] uppercase"
            >
              ← Squad
            </Link>
            <Reveal>
              <p className="eyebrow mt-8 mb-4">
                {p.number ? `#${p.number} · ` : ""}
                {p.position}
                {p.captain && " · Captain"}
              </p>
              <h1 className="text-7xl font-extrabold sm:text-9xl">{p.name}</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-chalk/85 mt-8 max-w-xl text-xl leading-relaxed">{p.bio}</p>
            </Reveal>
            <Reveal delay={0.2}>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-8">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
                      {k}
                    </dt>
                    <dd className="font-display mt-1 text-2xl font-bold uppercase">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal delay={0.15} y={50} className="mx-auto w-full max-w-md">
            <div className="relative">
              <div aria-hidden className="bg-grana/40 absolute inset-[10%] rounded-full blur-3xl" />
              <ShirtArt
                name={p.shirtName}
                number={p.number}
                variant={p.position === "Goalkeeper" ? "keeper" : "home"}
                className="relative drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)]"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <Container className="pb-20">
        <PlayerStatsSection player={p} />
      </Container>

      <Container className="flex items-stretch justify-between gap-4 border-y border-white/10 py-6">
        <Link href={`/squad/${prev.slug}/`} className="group">
          <span className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
            ← Previous
          </span>
          <span className="font-display group-hover:text-senyera block text-2xl font-bold uppercase transition-colors">
            {prev.number ? `#${prev.number} ` : ""}
            {prev.name}
          </span>
        </Link>
        <Link href={`/squad/${next.slug}/`} className="group text-right">
          <span className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
            Next →
          </span>
          <span className="font-display group-hover:text-senyera block text-2xl font-bold uppercase transition-colors">
            {next.number ? `#${next.number} ` : ""}
            {next.name}
          </span>
        </Link>
      </Container>

      {teammates.length > 0 && (
        <Container className="pt-20">
          <h2 className="mb-8 text-4xl font-extrabold">More {p.position.toLowerCase()}s</h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {teammates.map((t) => (
              <PlayerCard key={t.slug} player={t} />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}
