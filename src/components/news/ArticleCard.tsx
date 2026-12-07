import Link from "next/link";
import type { Article } from "@/types";
import { CoverArt } from "@/components/art/CoverArt";
import { cn, formatDate } from "@/lib/utils";

export function ArticleCard({ article: a, featured }: { article: Article; featured?: boolean }) {
  return (
    <Link href={`/news/${a.slug}/`} className="group block h-full">
      <article className="flex h-full flex-col">
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl",
            featured ? "aspect-[16/10]" : "aspect-[16/10]",
          )}
        >
          <CoverArt
            cover={a.cover}
            className="ease-out-expo absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-105"
          />
          <span className="bg-night/70 text-senyera absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-[0.65rem] tracking-[0.18em] uppercase backdrop-blur">
            {a.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col pt-5">
          <p className="text-mist font-mono text-[0.68rem] tracking-[0.18em] uppercase">
            <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readingTime} min read
          </p>
          <h3
            className={cn(
              "font-display group-hover:text-senyera mt-3 leading-[0.95] font-bold uppercase transition-colors",
              featured ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl",
            )}
          >
            {a.title}
          </h3>
          <p className="text-mist mt-3 line-clamp-3 text-sm leading-relaxed">{a.excerpt}</p>
        </div>
      </article>
    </Link>
  );
}
