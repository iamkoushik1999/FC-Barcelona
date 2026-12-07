import { NextResponse } from "next/server";
import { getMatches } from "@/lib/football-data";
import { featuredMatch, recentResult } from "@/lib/fixtures";
import { LIVE } from "@/lib/config";

/**
 * What's happening now: the live (or next) match, plus any result from the last
 * few hours. Polled by open tabs; cached for 30s at the edge, so the provider is
 * hit at most twice a minute however many people are watching.
 */
export const revalidate = 30;

export async function GET() {
  const matches = await getMatches();
  if (!matches.ok) return NextResponse.json({ error: matches.reason }, { status: 503 });
  return NextResponse.json(
    {
      match: featuredMatch(matches.data) ?? null,
      recent: recentResult(matches.data) ?? null,
      fetchedAt: matches.fetchedAt,
    },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${LIVE.revalidate.matches}, stale-while-revalidate=60`,
      },
    },
  );
}
