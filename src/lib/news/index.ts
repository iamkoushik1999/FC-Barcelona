import "server-only";

import { cache } from "react";
import { XMLParser } from "fast-xml-parser";
import { LIVE } from "@/lib/config";
import type { Live, NewsItem } from "@/types";

/**
 * News comes from public RSS feeds. We show the headline, a short excerpt, the
 * image the publisher supplies in the feed, and link to the original article —
 * never republishing full text.
 */
const FEEDS: { url: string; source: string; barcaOnly: boolean; limit?: number }[] = [
  {
    url: "https://www.football-espana.net/category/la-liga/barcelona/feed",
    source: "Football España",
    barcaOnly: true,
  },
  {
    url: "https://feeds.bbci.co.uk/sport/football/european/rss.xml",
    source: "BBC Sport",
    barcaOnly: false,
  },
  {
    url: "https://news.google.com/rss/search?q=%22FC+Barcelona%22+when:3d&hl=en-GB&gl=GB&ceid=GB:en",
    source: "Google News",
    // Search results include roundups that merely mention Barça — require it in the headline.
    barcaOnly: false,
    limit: 20,
  },
];

const RELEVANT =
  /barcelona|barça|barca|blaugrana|camp nou|flick|lamine|yamal|raphinha|pedri|cubars|gavi/i;
/**
 * This site covers the men's first team. Drop stories about the club's other
 * sections (basketball, women, youth, futsal…) and betting/odds content.
 */
const OFF_TOPIC =
  /basket|bàsquet|baloncesto|euroleague|euroliga|\bacb\b|iLERNA|futsal|handball|hockey|femen[íi]?|\bwomen|\bliga f\b|youth league|juvenil|barça atl[eè]tic|barca atletic|\bu1[6-9]\b|\bu2[0-3]\b|bet365|betting|\bbets\b|\bodds\b|\bpredictions?\b|\btips\b|casino|\bunder-?\s?(1[6-9]|2[0-3])s?\b|e-?sports/i;

const TRANSFER = /transfer|sign(s|ed|ing)?\b|deal|loan|bid|fee|contract|move to|swoop|target|exit/i;

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

type RawItem = Record<string, unknown>;

const text = (v: unknown): string => {
  if (v == null) return "";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (typeof v === "object" && "#text" in (v as object))
    return String((v as { "#text": unknown })["#text"]);
  return "";
};

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#8217;|&rsquo;/g, "’")
    .replace(/&#8216;|&lsquo;/g, "‘")
    .replace(/&#8220;|&ldquo;/g, "“")
    .replace(/&#8221;|&rdquo;/g, "”")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

const asArray = <T>(v: T | T[] | undefined): T[] => (v == null ? [] : Array.isArray(v) ? v : [v]);

function pickImage(item: RawItem): string | undefined {
  type Media = { "@_url"?: string; "@_width"?: string; "@_medium"?: string; "@_type"?: string };
  const media = [
    ...asArray(item["media:content"] as Media | Media[]),
    ...asArray(item["media:thumbnail"] as Media | Media[]),
    ...asArray(item.enclosure as Media | Media[]).filter((e) => e["@_type"]?.startsWith("image")),
  ].filter((m) => m["@_url"]);
  // Prefer the largest rendition the feed offers.
  media.sort((a, b) => Number(b["@_width"] ?? 0) - Number(a["@_width"] ?? 0));
  // BBC lists 240px thumbnails; its image CDN serves the same image at other widths.
  if (media[0]?.["@_url"]) {
    return media[0]["@_url"].replace(/(ichef\.bbci\.co\.uk\/ace\/standard\/)\d+\//, "$1976/");
  }
  const html = text(item["content:encoded"]) + text(item.description);
  return html.match(/<img[^>]+src="([^"]+)"/)?.[1];
}

async function readFeed(feed: (typeof FEEDS)[number]): Promise<NewsItem[]> {
  const res = await fetch(feed.url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; BlaugranaFanSite/1.0; RSS reader)" },
    next: { revalidate: LIVE.revalidate.news, tags: ["news"] },
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) throw new Error(`${feed.source}: HTTP ${res.status}`);
  const xml = parser.parse(await res.text());
  const items = asArray<RawItem>(xml?.rss?.channel?.item);

  return items
    .map((item): NewsItem | null => {
      let title = decode(text(item.title));
      const link = text(item.link).trim();
      if (!title || !link) return null;
      // Google News appends " - Publisher" to titles and names the real source.
      let source = feed.source;
      if (feed.source === "Google News") {
        source = decode(text(item.source)) || source;
        title = title.replace(
          new RegExp(`\\s+-\\s+${source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
          "",
        );
        // The suffix sometimes names a sub-brand (" - The Athletic" under The New York
        // Times); also drop a trailing " - Name" when it looks like a publisher name
        // (1–4 capitalised words), so real headlines with a dash are left alone.
        title = title.replace(/\s+[-–]\s+(?:[A-Z][\w.&'’]*\s?){1,4}$/, "");
      }
      const excerpt =
        feed.source === "Google News" ? undefined : decode(text(item.description)).slice(0, 260);
      const date = new Date(
        text(item.pubDate) || text(item["dc:date"]) || Date.now(),
      ).toISOString();
      return {
        id: link,
        title,
        link,
        source,
        date,
        excerpt: excerpt || undefined,
        image: pickImage(item),
      };
    })
    .filter((n): n is NewsItem => n !== null)
    .filter((n) => feed.barcaOnly || RELEVANT.test(`${n.title} ${n.excerpt ?? ""}`))
    .filter((n) => !OFF_TOPIC.test(`${n.title} ${n.excerpt ?? ""}`))
    .slice(0, feed.limit);
}

const dedupeKey = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .split(" ")
    .slice(0, 8)
    .join(" ");

/** Latest Barça headlines from all feeds, newest first, de-duplicated. */
export const getNews = cache(async (): Promise<Live<NewsItem[]>> => {
  const settled = await Promise.allSettled(FEEDS.map(readFeed));
  settled.forEach((s) => s.status === "rejected" && console.error("[news]", s.reason));
  const all = settled.flatMap((s) => (s.status === "fulfilled" ? s.value : []));
  if (!all.length) return { ok: false, reason: "unavailable" };

  const seen = new Set<string>();
  // Newest first, but image-less items rank as if 6h older, so the aggregator's
  // text-only headlines don't bury publishers that ship photos. Drop anything stale.
  const rank = (n: NewsItem) => +new Date(n.date) - (n.image ? 0 : 6 * 3_600_000);
  const monthAgo = Date.now() - 30 * 86_400_000;
  const items = all
    .filter((n) => +new Date(n.date) > monthAgo)
    .sort((a, b) => rank(b) - rank(a))
    .filter((n) => {
      const k = dedupeKey(n.title);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  return { ok: true, data: items, fetchedAt: new Date().toISOString() };
});

export const isTransferStory = (n: NewsItem) => TRANSFER.test(`${n.title} ${n.excerpt ?? ""}`);
