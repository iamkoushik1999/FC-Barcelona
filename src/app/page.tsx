import Link from "next/link";
import { FixtureRow } from "@/components/fixtures/FixtureRow";
import { Hero } from "@/components/home/Hero";
import { NextMatch } from "@/components/home/NextMatch";
import { SquadRail } from "@/components/home/SquadRail";
import { Ticker } from "@/components/home/Ticker";
import { NewsCard } from "@/components/news/NewsCard";
import { StandingsTable } from "@/components/table/StandingsTable";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { DataNotice } from "@/components/ui/DataNotice";
import { LiveStamp } from "@/components/ui/LiveStamp";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { trophyCabinet } from "@/data/history";
import { seasonLabel } from "@/lib/config";
import { getMatches, getSquad, getTable } from "@/lib/football-data";
import { featuredMatch, outcome, splitFixtures } from "@/lib/fixtures";
import { getNews } from "@/lib/news";
import { cn, ordinal } from "@/lib/utils";

/** Re-render in the background at most once a minute; visitors always get a cached page. */
export const revalidate = 60;

/** Featured players for the home rail — editorial pick, filtered to whoever is in the live squad. */
const SPOTLIGHT = [
  "lamine-yamal",
  "pedri",
  "raphinha",
  "rodri",
  "pau-cubarsi",
  "gavi",
  "fermin-lopez",
  "frenkie-de-jong",
  "anthony-gordon",
  "joan-garcia",
];

export default async function HomePage() {
  const [matches, table, squad, news] = await Promise.all([
    getMatches(),
    getTable(),
    getSquad(),
    getNews(),
  ]);

  const season = seasonLabel();
  const fixtures = matches.ok ? matches.data : [];
  const { results } = splitFixtures(fixtures);
  const barca = table.ok ? table.data.find((r) => r.isBarca) : undefined;
  const academy = squad.players.filter((p) => p.fromAcademy);
  const spotlight = [
    ...SPOTLIGHT.map((s) => squad.players.find((p) => p.slug === s)).filter((p) => !!p),
    ...squad.players.filter((p) => !SPOTLIGHT.includes(p.slug)),
  ].slice(0, 10);
  const headlines = news.ok ? news.data : [];
  const [lead, ...rest] = headlines.slice(0, 3);

  const ticker = [
    ...(barca
      ? [
          `${barca.position === 1 ? "Líders" : ordinal(barca.position)} — ${barca.points} pts from ${barca.played}`,
        ]
      : []),
    ...results.slice(0, 4).map((f) => {
      const line =
        f.venue === "home"
          ? `Barça ${f.score![0]}–${f.score![1]} ${f.opponent}`
          : `${f.opponent} ${f.score![1]}–${f.score![0]} Barça`;
      return `${f.competition}: ${line}`;
    }),
    ...headlines.slice(0, 4).map((n) => n.title),
    "Visca el Barça",
  ];

  return (
    <>
      <Hero season={season} points={barca?.points} position={barca?.position} />
      <Ticker items={ticker} />

      <Container as="section" className="pt-24 sm:pt-32">
        <Reveal>
          {matches.ok ? (
            <NextMatch initial={featuredMatch(fixtures)} />
          ) : (
            <DataNotice reason={matches.reason} />
          )}
        </Reveal>
      </Container>

      {/* Table + recent results */}
      <Container as="section" className="pt-24 sm:pt-32">
        <SectionHeading
          eyebrow={`LaLiga ${season}`}
          title="How it stands"
          href="/fixtures/"
          linkLabel="Full table & fixtures"
        />
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            {table.ok ? (
              <>
                <StandingsTable rows={table.data} compact />
                <div className="mt-3">
                  <LiveStamp at={table.fetchedAt} />
                </div>
              </>
            ) : (
              <DataNotice reason={table.reason} />
            )}
          </Reveal>
          <div className="flex flex-col gap-4">
            {results.slice(0, 3).map((f, i) => (
              <Reveal key={f.id} delay={i * 0.08}>
                <FixtureRow fixture={f} />
              </Reveal>
            ))}
            {results.length > 0 && (
              <Reveal
                delay={0.2}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-white/15 p-6"
              >
                <span className="text-mist font-mono text-xs tracking-widest uppercase">
                  Last 5
                </span>
                <div className="flex gap-1.5">
                  {results.slice(0, 5).map((f) => {
                    const o = outcome(f);
                    return (
                      <span
                        key={f.id}
                        className={cn(
                          "grid h-8 w-8 place-items-center rounded-full font-mono text-xs font-bold",
                          o === "W"
                            ? "bg-emerald-500/15 text-emerald-300"
                            : o === "D"
                              ? "text-chalk bg-white/10"
                              : "bg-grana/25 text-[#ff8aa8]",
                        )}
                      >
                        {o}
                      </span>
                    );
                  })}
                </div>
                {barca && (
                  <span className="font-display text-mist ml-auto text-lg uppercase">
                    {barca.goalsFor} scored · {barca.goalsAgainst} conceded
                  </span>
                )}
              </Reveal>
            )}
          </div>
        </div>
      </Container>

      {/* Squad rail */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHeading
            eyebrow="La plantilla"
            title="The squad"
            href="/squad/"
            linkLabel={`All ${squad.players.length} players`}
          />
        </Container>
        <SquadRail players={spotlight} />
      </section>

      {/* La Masia band */}
      {academy.length > 0 && (
        <section className="relative mt-24 overflow-hidden sm:mt-32">
          <div aria-hidden className="stripes absolute inset-0 opacity-[0.12]" />
          <Container className="relative grid gap-10 py-20 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
            <Reveal>
              <p className="font-display text-[10rem] leading-[0.8] font-extrabold sm:text-[14rem]">
                <Counter to={academy.length} />
                <span className="text-mist">/{squad.players.length}</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow mb-4">Fets a casa</p>
              <h2 className="text-5xl font-extrabold sm:text-6xl">Made at La Masia</h2>
              <p className="text-chalk/80 mt-5 max-w-xl text-lg leading-relaxed">
                {academy.length} of the {squad.players.length} players in this season&apos;s
                first-team squad came through the academy —{" "}
                {academy
                  .slice(0, 6)
                  .map((p) => p.shirtName)
                  .join(", ")}
                . No other elite club trusts its own kids like this. It&apos;s not a slogan.
                It&apos;s the whole point.
              </p>
            </Reveal>
          </Container>
        </section>
      )}

      {/* News */}
      <Container as="section" className="pt-24 sm:pt-32">
        <SectionHeading
          eyebrow="Notícies"
          title="Latest headlines"
          href="/news/"
          linkLabel="All news"
        />
        {lead ? (
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <Reveal>
              <NewsCard item={lead} featured />
            </Reveal>
            <div className="grid gap-10">
              {rest.map((n, i) => (
                <Reveal key={n.id} delay={0.1 + i * 0.08}>
                  <NewsCard item={n} />
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <DataNotice reason={news.ok ? "unavailable" : news.reason} />
        )}
      </Container>

      {/* Trophy cabinet */}
      <Container as="section" className="pt-24 sm:pt-32">
        <SectionHeading
          eyebrow="La vitrina"
          title="Trophy cabinet"
          href="/history/"
          linkLabel="Season by season"
        />
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {trophyCabinet.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.05}
              className="group bg-night hover:bg-ink p-7 transition-colors duration-500"
            >
              <p className="font-display text-chalk group-hover:text-senyera text-7xl font-extrabold transition-colors duration-500">
                <Counter to={t.count} />
              </p>
              <p className="text-mist mt-3 font-mono text-[0.7rem] tracking-[0.18em] uppercase">
                {t.name}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Coach */}
      <Container as="section" className="pt-24 sm:pt-32">
        <Reveal className="from-ink to-night grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br p-8 sm:p-12 md:grid-cols-[1fr_2fr] md:items-center">
          <div>
            <p className="eyebrow mb-3">L&apos;entrenador</p>
            <h2 className="text-6xl font-extrabold">{squad.coach.name}</h2>
            <p className="text-mist mt-2 font-mono text-xs tracking-widest uppercase">
              Head coach{squad.coach.since ? ` · since ${squad.coach.since}` : ""}
            </p>
          </div>
          <div>
            {squad.coach.bio && (
              <p className="text-chalk/85 text-xl leading-relaxed">{squad.coach.bio}</p>
            )}
            <Link
              href="/history/"
              className="text-senyera mt-6 inline-block font-mono text-xs tracking-[0.18em] uppercase hover:underline"
            >
              The club&apos;s story →
            </Link>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
