import type { MetadataRoute } from "next";
import { getMatches, getSquad } from "@/lib/football-data";
import { SITE_URL } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [{ players }, matches] = await Promise.all([getSquad(), getMatches()]);
  const played = matches.ok ? matches.data.filter((f) => f.status === "finished") : [];
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "hourly"],
    ["/fixtures/", 0.9, "hourly"],
    ["/news/", 0.8, "hourly"],
    ["/squad/", 0.8, "weekly"],
    ["/stats/", 0.7, "daily"],
    ["/transfers/", 0.7, "daily"],
    ["/history/", 0.6, "monthly"],
  ];
  return [
    ...pages.map(([path, priority, changeFrequency]) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...players.map((p) => ({
      url: `${SITE_URL}/squad/${p.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...played.map((f) => ({
      url: `${SITE_URL}/match/${f.id}/`,
      lastModified: new Date(f.date),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
