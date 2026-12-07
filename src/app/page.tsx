import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { NextMatch } from "@/components/home/NextMatch";
import { SquadRail } from "@/components/home/SquadRail";
import { Ticker } from "@/components/home/Ticker";
import { ArticleCard } from "@/components/news/ArticleCard";
import { FixtureRow } from "@/components/fixtures/FixtureRow";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fixtures, getOutcome, leagueSnapshot } from "@/data/fixtures";
import { trophyCabinet } from "@/data/history";
import { latestArticles } from "@/data/news";
import { coach, players } from "@/data/players";

const spotlight = [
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

export default function HomePage() {
  const s = leagueSnapshot;
  const played = fixtures
    .filter((f) => f.score)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  const academy = players.filter((p) => p.fromAcademy).length;
  const featured = spotlight.map((slug) => players.find((p) => p.slug === slug)!).filter(Boolean);
  const [lead, ...rest] = latestArticles(3);

  const ticker = [
    `${s.position === 1 ? "Líders" : `${s.position}th`} — ${s.points} pts from ${s.played} games`,
    ...played.map((f) => {
      const o =
        f.venue === "home"
          ? `Barça ${f.score![0]}–${f.score![1]} ${f.opponent}`
          : `${f.opponent} ${f.score![1]}–${f.score![0]} Barça`;
      return `${f.competition}: ${o}`;
    }),
    s.biggestWin,
    `${academy} La Masia graduates in the first-team squad`,
    "Visca el Barça",
  ];

  return (
    <>
      <Hero season="2026/27" points={s.points} position={s.position} />
      <Ticker items={ticker} />

      {/* Next match */}
      <Container as="section" className="pt-24 sm:pt-32">
        <Reveal>
          <NextMatch />
        </Reveal>
      </Container>

      {/* League snapshot + latest result */}
      <Container as="section" className="pt-24 sm:pt-32">
        <SectionHeading
          eyebrow="LaLiga 2026/27"
          title="How it stands"
          href="/fixtures/"
          linkLabel="Fixtures & results"
        />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-mist font-mono text-xs tracking-[0.18em] uppercase">Position</p>
                <p className="font-display text-senyera text-[9rem] leading-[0.8] font-extrabold">
                  {s.position}
                  <span className="align-top text-5xl">{s.position === 1 ? "st" : "th"}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-mist font-mono text-xs tracking-[0.18em] uppercase">Points</p>
                <p className="font-display text-7xl font-extrabold">
                  <Counter to={s.points} />
                </p>
              </div>
            </div>
            <dl className="mt-8 grid grid-cols-4 gap-3 border-t border-white/10 pt-6 text-center">
              {[
                ["P", s.played],
                ["W", s.won],
                ["GF", s.goalsFor],
                ["GA", s.goalsAgainst],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
                    {k}
                  </dt>
                  <dd className="font-display text-3xl font-bold">
                    <Counter to={v as number} />
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <div className="text-mist mb-2 flex justify-between font-mono text-[0.65rem] tracking-widest uppercase">
                <span>Win rate</span>
                <span>{Math.round((s.won / s.played) * 100)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="from-blau via-grana to-senyera h-full rounded-full bg-gradient-to-r"
                  style={{ width: `${(s.won / s.played) * 100}%` }}
                />
              </div>
            </div>
            <p className="text-mist mt-6 text-sm">{s.note}</p>
          </Reveal>

          <div className="flex flex-col gap-4">
            {played.slice(0, 3).map((f, i) => (
              <Reveal key={f.id} delay={i * 0.08}>
                <FixtureRow fixture={f} />
              </Reveal>
            ))}
            <Reveal
              delay={0.2}
              className="flex flex-1 items-center gap-4 rounded-2xl border border-dashed border-white/15 p-6"
            >
              <span className="text-mist font-mono text-xs tracking-widest uppercase">Form</span>
              <div className="flex gap-1.5">
                {played.slice(0, 5).map((f) => (
                  <span
                    key={f.id}
                    className={`grid h-8 w-8 place-items-center rounded-full font-mono text-xs font-bold ${getOutcome(f) === "W" ? "bg-emerald-500/15 text-emerald-300" : getOutcome(f) === "D" ? "text-chalk bg-white/10" : "bg-grana/25 text-[#ff8aa8]"}`}
                  >
                    {getOutcome(f)}
                  </span>
                ))}
              </div>
              <span className="font-display text-mist ml-auto text-lg uppercase">
                Biggest win: {s.biggestWin}
              </span>
            </Reveal>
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
            linkLabel={`All ${players.length} players`}
          />
        </Container>
        <SquadRail players={featured} />
      </section>

      {/* La Masia band */}
      <section className="relative mt-24 overflow-hidden sm:mt-32">
        <div aria-hidden className="stripes absolute inset-0 opacity-[0.12]" />
        <Container className="relative grid gap-10 py-20 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
          <Reveal>
            <p className="font-display text-[10rem] leading-[0.8] font-extrabold sm:text-[14rem]">
              <Counter to={academy} />
              <span className="text-mist">/{players.length}</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow mb-4">Fets a casa</p>
            <h2 className="text-5xl font-extrabold sm:text-6xl">Made at La Masia</h2>
            <p className="text-chalk/80 mt-5 max-w-xl text-lg leading-relaxed">
              Of the {players.length} players in this season&apos;s first-team squad, {academy} came
              through the academy. Lamine, Cubarsí, Gavi, Fermín, Balde, Bernal — no other elite
              club in the world trusts its own kids like this. It&apos;s not a slogan. It&apos;s the
              whole point.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* News */}
      <Container as="section" className="pt-24 sm:pt-32">
        <SectionHeading
          eyebrow="Notícies"
          title="Latest from the Camp Nou"
          href="/news/"
          linkLabel="All news"
        />
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <ArticleCard article={lead} featured />
          </Reveal>
          <div className="grid gap-10">
            {rest.map((a, i) => (
              <Reveal key={a.slug} delay={0.1 + i * 0.08}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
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
            <h2 className="text-6xl font-extrabold">{coach.name}</h2>
            <p className="text-mist mt-2 font-mono text-xs tracking-widest uppercase">
              {coach.role} · since {coach.since}
            </p>
          </div>
          <div>
            <p className="text-chalk/85 text-xl leading-relaxed">{coach.bio}</p>
            <Link
              href="/history/"
              className="text-senyera mt-6 inline-block font-mono text-xs tracking-[0.18em] uppercase hover:underline"
            >
              Two titles in two seasons →
            </Link>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
