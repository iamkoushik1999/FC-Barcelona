"use client";

/* eslint-disable @next/next/no-img-element -- publisher images from RSS; not ours to optimise/proxy */
import { useState } from "react";
import type { NewsItem } from "@/types";
import { CoverArt } from "@/components/art/CoverArt";
import { cn, timeAgo } from "@/lib/utils";

const covers = ["stadium", "stripes", "pitch", "night", "trophy"] as const;
const coverFor = (id: string) =>
  covers[[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % covers.length];

/** A headline from an external publisher. Always links out to the original. */
export function NewsCard({ item, featured }: { item: NewsItem; featured?: boolean }) {
  const [broken, setBroken] = useState(false);
  const showImage = item.image && !broken;

  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer" className="group block h-full">
      <article className="flex h-full flex-col">
        <div className="bg-ink relative aspect-[16/10] overflow-hidden rounded-2xl">
          {showImage ? (
            <img
              src={item.image}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setBroken(true)}
              className="ease-out-expo absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
            />
          ) : (
            <CoverArt
              cover={coverFor(item.id)}
              className="ease-out-expo absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-105"
            />
          )}
          <div className="from-night/60 absolute inset-0 bg-gradient-to-t to-transparent" />
          <span className="bg-night/75 text-senyera absolute top-4 left-4 rounded-full px-3 py-1 font-mono text-[0.62rem] tracking-[0.18em] uppercase backdrop-blur">
            {item.source}
          </span>
        </div>
        <div className="flex flex-1 flex-col pt-5">
          <p className="text-mist font-mono text-[0.68rem] tracking-[0.18em] uppercase">
            <time dateTime={item.date} suppressHydrationWarning>
              {timeAgo(item.date)}
            </time>{" "}
            · {item.source} <span aria-hidden>↗</span>
          </p>
          <h3
            className={cn(
              "font-display group-hover:text-senyera mt-3 leading-[0.95] font-bold uppercase transition-colors",
              featured ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl",
            )}
          >
            {item.title}
          </h3>
          {item.excerpt && (
            <p className="text-mist mt-3 line-clamp-3 text-sm leading-relaxed">{item.excerpt}</p>
          )}
        </div>
      </article>
    </a>
  );
}
