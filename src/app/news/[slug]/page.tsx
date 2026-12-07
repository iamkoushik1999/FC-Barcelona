import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoverArt } from "@/components/art/CoverArt";
import { ArticleCard } from "@/components/news/ArticleCard";
import { ReadingProgress } from "@/components/news/ReadingProgress";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { articles, getArticle, latestArticles } from "@/data/news";
import { formatDate, SITE_NAME, SITE_URL } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/news/${a.slug}/` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.date },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const more = latestArticles(10)
    .filter((x) => x.slug !== a.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: `${SITE_URL}/news/${a.slug}/`,
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        <header className="relative">
          <div className="relative h-[70svh] min-h-[420px] overflow-hidden">
            <CoverArt cover={a.cover} className="absolute inset-0" />
            <div className="from-night via-night/60 to-night/10 absolute inset-0 bg-gradient-to-t" />
          </div>
          <Container className="relative -mt-72 sm:-mt-80">
            <Link
              href="/news/"
              className="text-mist hover:text-chalk font-mono text-xs tracking-[0.18em] uppercase"
            >
              ← All news
            </Link>
            <Reveal>
              <p className="eyebrow mt-6 mb-4">
                {a.category} ·{" "}
                <time dateTime={a.date}>{formatDate(a.date, { weekday: "long" })}</time> ·{" "}
                {a.readingTime} min
              </p>
              <h1 className="max-w-5xl text-5xl font-extrabold sm:text-7xl">{a.title}</h1>
            </Reveal>
          </Container>
        </header>

        <Container className="relative pt-14">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <p className="border-senyera text-chalk mb-10 border-l-2 pl-5 text-xl leading-relaxed">
                {a.excerpt}
              </p>
            </Reveal>
            <div className="prose-barca">
              {a.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <p className="font-display text-senyera mt-12 text-2xl uppercase">Visca el Barça. ✦</p>
          </div>
        </Container>
      </article>

      <Container className="pt-24">
        <h2 className="mb-10 border-b border-white/10 pb-5 text-4xl font-extrabold">
          Keep reading
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((m) => (
            <ArticleCard key={m.slug} article={m} />
          ))}
        </div>
      </Container>
    </>
  );
}
