import type { MetadataRoute } from "next";
import { articles } from "@/data/news";
import { players } from "@/data/players";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = ["", "/fixtures/", "/squad/", "/transfers/", "/history/", "/news/"].map((p) => ({
    url: `${SITE_URL}${p || "/"}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...players.map((p) => ({
      url: `${SITE_URL}/squad/${p.slug}/`,
      lastModified: now,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/news/${a.slug}/`,
      lastModified: new Date(a.date),
      priority: 0.7,
    })),
  ];
}
