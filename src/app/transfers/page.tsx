import type { Metadata } from "next";
import { NewsCard } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";
import { DataNotice } from "@/components/ui/DataNotice";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getNews, isTransferStory } from "@/lib/news";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { arrivals, departures, transferWindow } from "@/data/transfers";
import type { Transfer } from "@/types";
import { cn } from "@/lib/utils";

/** Transfer headlines refresh every 10 minutes; the completed-deals ledger is curated. */
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Transfers — Summer 2026",
  description:
    "Every FC Barcelona arrival and departure from the summer 2026 transfer window: Gordon, Rodri, Adeyemi, Gabriel Jesus and more.",
  alternates: { canonical: "/transfers/" },
};

function TransferList({
  title,
  catalan,
  items,
  direction,
}: {
  title: string;
  catalan: string;
  items: Transfer[];
  direction: "in" | "out";
}) {
  return (
    <section>
      <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-4">
        <h2 className="flex items-center gap-3 text-5xl font-extrabold">
          <span
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full text-xl",
              direction === "in"
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-grana/25 text-[#ff8aa8]",
            )}
            aria-hidden
          >
            {direction === "in" ? "↓" : "↑"}
          </span>
          {title}
        </h2>
        <span className="text-senyera font-mono text-xs tracking-widest uppercase">{catalan}</span>
      </div>
      <ul className="divide-y divide-white/10">
        {items.map((t, i) => (
          <Reveal
            as="li"
            key={t.player}
            delay={i * 0.04}
            className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5"
          >
            <div>
              <p className="font-display group-hover:text-senyera text-3xl font-bold uppercase transition-colors">
                {t.player}
              </p>
              <p className="text-mist font-mono text-[0.68rem] tracking-[0.15em] uppercase">
                {t.position}
                {t.club !== "—" && (
                  <>
                    {" · "}
                    {direction === "in" ? "from" : "to"} {t.club}
                  </>
                )}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-bold">{t.fee ?? "—"}</p>
              <p className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
                {t.type}
              </p>
            </div>
            {t.note && <p className="text-mist col-span-2 mt-1 text-sm">{t.note}</p>}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export default async function TransfersPage() {
  const w = transferWindow;
  const news = await getNews();
  const rumours = news.ok ? news.data.filter(isTransferStory).slice(0, 6) : [];
  return (
    <>
      <PageHero
        eyebrow={`Mercat · ${w.name}`}
        title="Transfers"
        catalan="Fitxatges"
        intro="A summer that reshaped Flick's squad: a Ballon d'Or winner in midfield, a Premier League winger built for the press — and some very emotional goodbyes."
      >
        <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-6">
          {[
            ["Spent", w.spent],
            ["Received", w.received],
            ["Operations", w.operations],
          ].map(([k, v]) => (
            <div key={k as string} className="border-senyera/60 border-l-2 pl-4">
              <dt className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">{k}</dt>
              <dd className="font-display text-4xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="text-mist/70 mt-4 font-mono text-[0.65rem] tracking-widest uppercase">
          Completed deals from the last window · fees as reported, approximate
        </p>
      </PageHero>
      <Container className="grid gap-20 pt-20 lg:grid-cols-2 lg:gap-16">
        <TransferList title="Arrivals" catalan="Arribades" items={arrivals} direction="in" />
        <TransferList title="Departures" catalan="Sortides" items={departures} direction="out" />
      </Container>

      <Container as="section" className="pt-24">
        <SectionHeading
          eyebrow="Rumors i fitxatges"
          title="Transfer talk — live"
          href="/news/"
          linkLabel="All news"
        />
        {rumours.length ? (
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rumours.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
        ) : (
          <DataNotice reason={news.ok ? "unavailable" : news.reason} />
        )}
      </Container>
    </>
  );
}
