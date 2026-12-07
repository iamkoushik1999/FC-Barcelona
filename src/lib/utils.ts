import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

/**
 * Canonical origin used for the sitemap, robots.txt, canonical links and JSON-LD.
 * Priority: explicit env var → Vercel's production domain (set automatically) → localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const SITE_NAME = "Blaugrana";

/** Short label for a nationality tag: "GB-ENG" → "ENG", "ES" → "ES". */
export const countryTag = (code: string) => code.split("-").pop()!.toUpperCase();

export function ageOn(born: string, on = new Date()): number {
  const b = new Date(born);
  let age = on.getFullYear() - b.getFullYear();
  const m = on.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < b.getDate())) age--;
  return age;
}

const tz = "Europe/Madrid";

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: tz,
    ...opts,
  }).format(new Date(iso));
}

export function formatKickoff(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: tz,
  }).format(new Date(iso));
}
