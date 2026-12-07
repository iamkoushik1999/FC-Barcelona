import type { Metadata } from "next";
import { ArticleCard } from "@/components/news/ArticleCard";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { latestArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "News",
  description:
    "Match previews, reports, transfer analysis and opinion on FC Barcelona's men's first team.",
  alternates: { canonical: "/news/" },
};

export default function NewsPage() {
  const [lead, ...rest] = latestArticles(100);
  return (
    <>
      <PageHero
        eyebrow="Notícies"
        title="News & opinion"
        catalan="Notícies"
        intro="Previews, reports and the occasional rant. Written by a fan, so expect bias."
      />
      <Container className="pt-16">
        <Reveal className="mb-16">
          <ArticleCard article={lead} featured />
        </Reveal>
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
