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
 * Cached GET against football-data.org.
 *
 * Every response goes through Next's data cache with a per-resource revalidate
 * window, so visitors are served the cached copy and the API is hit at most
 * once per window — this keeps us well inside the free plan's 10 requests/minute.
 */
export async function fdGet<T>(path: string, revalidate: number): Promise<T> {
  const key = process.env.FOOTBALL_DATA_API_KEY;
  if (!key) throw new FootballDataError("FOOTBALL_DATA_API_KEY is not set");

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
  return res.json() as Promise<T>;
}
