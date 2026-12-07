import type { Metadata } from "next";
import { NewsCard } from "@/components/news/NewsCard";
import { Container } from "@/components/ui/Container";
import { DataNotice } from "@/components/ui/DataNotice";
import { LiveStamp } from "@/components/ui/LiveStamp";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { getNews } from "@/lib/news";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "News",
  description:
    "The latest FC Barcelona headlines from around the web — match reports, transfer stories and analysis, updated every few minutes.",
  alternates: { canonical: "/news/" },
};

export default async function NewsPage() {
  const news = await getNews();
  const items = news.ok ? news.data.slice(0, 31) : [];
  const [lead, ...rest] = items;
  const sources = [...new Set(items.map((n) => n.source))].slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow="Notícies"
        title="News"
        catalan="Notícies"
        intro={`Barça headlines from around the web, refreshed every few minutes.${sources.length ? ` From ${sources.join(", ")} and more.` : ""}`}
      >
        {news.ok && (
          <div className="mt-6">
            <LiveStamp at={news.fetchedAt} />
          </div>
        )}
      </PageHero>
      <Container className="pt-16">
        {lead ? (
          <>
            <Reveal className="mb-16">
              <NewsCard item={lead} featured />
            </Reveal>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((n, i) => (
                <Reveal key={n.id} delay={(i % 3) * 0.08}>
                  <NewsCard item={n} />
                </Reveal>
              ))}
            </div>
          </>
        ) : (
          <DataNotice reason={news.ok ? "unavailable" : news.reason} />
        )}
      </Container>
    </>
  );
}
