import type { Metadata } from "next";
import { SeasonChart } from "@/components/history/SeasonChart";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { milestones, seasons as pastSeasons, trophyCabinet } from "@/data/history";
import { seasonLabel } from "@/lib/config";
import { getScorers, getSquad, getTable } from "@/lib/football-data";
import type { Season } from "@/types";
import { cn, ordinal } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "History & season-by-season stats",
  description:
    "FC Barcelona season by season since 2008/09 — league finishes, points, top scorers, coaches and trophies — plus the club's trophy cabinet and key moments since 1899.",
  alternates: { canonical: "/history/" },
};

export default async function HistoryPage() {
  const [table, scorers, squad] = await Promise.all([getTable(), getScorers(), getSquad()]);
  const b = table.ok ? table.data.find((r) => r.isBarca) : undefined;
  const top = scorers.ok ? [...scorers.data].sort((x, y) => y.goals - x.goals)[0] : undefined;
  // The current season is live; finished seasons are history and never change.
  const current: Season | undefined =
    b && !pastSeasons.some((s) => s.season === seasonLabel())
      ? {
          season: seasonLabel(),
          league: b.position,
          points: b.points,
          coach: squad.coach.name,
          topScorer: top?.name ?? "—",
          goals: top?.goals,
          honours: [],
          note: `In progress · ${b.played} played, live`,
        }
      : undefined;
  const seasons = current ? [current, ...pastSeasons] : pastSeasons;
  const titles = pastSeasons.filter((s) => s.league === 1).length;
  return (
    <>
      <PageHero
        eyebrow="Des de 1899"
        title="History"
        catalan="Història"
        intro={`From Joan Gamper's newspaper ad to Lamine Yamal. ${titles} league titles in the last ${pastSeasons.length} seasons alone.`}
      />

      <Container as="section" className="pt-20">
        <SectionHeading eyebrow="La vitrina" title="Trophy cabinet" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {trophyCabinet.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.05}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <p className="font-display text-senyera text-6xl font-extrabold">
                <Counter to={t.count} />
              </p>
              <p className="text-mist mt-2 font-mono text-[0.68rem] tracking-[0.15em] uppercase">
                {t.name}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>

      <Container as="section" className="pt-24">
        <SectionHeading eyebrow="Punts per temporada" title="Points, season by season" />
        <Reveal className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 pt-12 sm:p-10 sm:pt-14">
          <SeasonChart seasons={pastSeasons} />
        </Reveal>
      </Container>

      <Container as="section" className="pt-24">
        <SectionHeading eyebrow="Temporada a temporada" title="Every season since Pep" />
        <div className="overflow-x-auto rounded-2xl border border-white/10" data-lenis-prevent>
          <table className="w-full min-w-[760px] text-left">
            <thead className="text-mist bg-white/[0.04] font-mono text-[0.65rem] tracking-widest uppercase">
              <tr>
                <th className="px-5 py-4 font-medium">Season</th>
                <th className="px-5 py-4 font-medium">LaLiga</th>
                <th className="px-5 py-4 font-medium">Pts</th>
                <th className="px-5 py-4 font-medium">Coach</th>
                <th className="px-5 py-4 font-medium">League top scorer</th>
                <th className="px-5 py-4 font-medium">Honours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {seasons.map((s) => (
                <tr key={s.season} className="group transition-colors hover:bg-white/[0.03]">
                  <td className="px-5 py-4 align-top">
                    <span className="font-display text-2xl font-bold">{s.season}</span>
                    {s.note && <p className="text-mist mt-1 max-w-[16rem] text-xs">{s.note}</p>}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <span
                      className={cn(
                        "inline-grid h-9 min-w-9 place-items-center rounded-full px-2 font-mono text-xs font-bold",
                        s.league === 1 ? "bg-senyera text-night" : "text-chalk bg-white/10",
                      )}
                    >
                      {ordinal(s.league)}
                    </span>
                  </td>
                  <td className="font-display px-5 py-4 align-top text-2xl font-bold tabular-nums">
                    {s.points ?? "—"}
                  </td>
                  <td className="text-chalk/85 px-5 py-4 align-top text-sm">{s.coach}</td>
                  <td className="px-5 py-4 align-top text-sm">
                    {s.topScorer}{" "}
                    {s.goals !== undefined && (
                      <span className="text-mist font-mono">({s.goals})</span>
                    )}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="flex flex-wrap gap-1.5">
                      {s.honours.length ? (
                        s.honours.map((h) => (
                          <span
                            key={h}
                            className="bg-grana/25 rounded px-2 py-0.5 font-mono text-[0.6rem] tracking-wider text-[#ffb3c6] uppercase"
                          >
                            {h}
                          </span>
                        ))
                      ) : (
                        <span className="text-mist text-xs">—</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <Container as="section" className="pt-24">
        <SectionHeading eyebrow="Moments" title="Since 1899" />
        <ol className="relative ml-3 border-l border-white/15">
          {milestones.map((m, i) => (
            <Reveal
              as="li"
              key={m.year}
              delay={0.02 * i}
              className="relative pb-12 pl-10 last:pb-0"
            >
              <span className="border-night bg-senyera absolute top-2 -left-[7px] h-3.5 w-3.5 rounded-full border-2" />
              <p className="font-display text-6xl font-extrabold text-white/15">{m.year}</p>
              <h3 className="mt-1 text-3xl font-bold">{m.title}</h3>
              <p className="text-mist mt-2 max-w-xl">{m.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </>
  );
}
