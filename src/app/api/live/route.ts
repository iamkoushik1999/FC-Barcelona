import { NextResponse } from "next/server";
import { getMatches } from "@/lib/football-data";
import { featuredMatch } from "@/lib/fixtures";
import { LIVE } from "@/lib/config";

/**
 * The featured (live or next) match, for the home page to poll.
 * Cached for 30s at the edge, so thousands of open tabs still cost
 * at most two provider calls a minute.
 */
export const revalidate = 30;

export async function GET() {
  const matches = await getMatches();
  if (!matches.ok) return NextResponse.json({ error: matches.reason }, { status: 503 });
  return NextResponse.json(
    { match: featuredMatch(matches.data) ?? null, fetchedAt: matches.fetchedAt },
    {
      headers: {
        "Cache-Control": `public, s-maxage=${LIVE.revalidate.matches}, stale-while-revalidate=60`,
      },
    },
  );
}
