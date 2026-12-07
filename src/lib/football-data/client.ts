import "server-only";

const BASE = "https://api.football-data.org/v4";

export class FootballDataError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
  }
}

/**
 * Last good response per path, kept in the server instance's memory. If the
 * provider rate-limits us (429) or blips, we serve this instead of replacing
 * good data on the page with an error notice.
 */
const lastGood = new Map<string, unknown>();

/**
 * Cached GET against football-data.org.
 *
 * Every response goes through Next's data cache with a per-resource revalidate
 * window, so visitors are served the cached copy and the API is hit at most
 * once per window — this keeps us well inside the free plan's 10 requests/minute.
 */
export async function fdGet<T>(path: string, revalidate: number): Promise<T> {
  const key = process.env.FOOTBALL_DATA_API_KEY;
  if (!key) throw new FootballDataError("FOOTBALL_DATA_API_KEY is not set");

  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { "X-Auth-Token": key },
      next: { revalidate, tags: ["football-data"] },
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new FootballDataError(
        `football-data ${res.status} on ${path}: ${body.slice(0, 200)}`,
        res.status,
      );
    }
    const data = (await res.json()) as T;
    lastGood.set(path, data);
    return data;
  } catch (err) {
    if (lastGood.has(path)) {
      console.warn("[football-data] serving last good data for", path, "—", (err as Error).message);
      return lastGood.get(path) as T;
    }
    throw err;
  }
}
