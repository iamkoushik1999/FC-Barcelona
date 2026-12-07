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

export const AUTHOR = {
  name: "Koushik Dutta",
  url: "https://github.com/iamkoushik1999",
} as const;

const NATION_CODES: Record<string, string> = {
  Spain: "ESP",
  England: "ENG",
  Brazil: "BRA",
  Portugal: "POR",
  France: "FRA",
  Germany: "GER",
  Netherlands: "NED",
  Poland: "POL",
  Denmark: "DEN",
  Croatia: "CRO",
  Sweden: "SWE",
  Egypt: "EGY",
  Uruguay: "URU",
  Argentina: "ARG",
  Belgium: "BEL",
  Italy: "ITA",
  Morocco: "MAR",
  Senegal: "SEN",
  "United States": "USA",
  Switzerland: "SUI",
  Austria: "AUT",
  Norway: "NOR",
  Japan: "JPN",
};

/** Short nationality tag: "Spain" → "ESP". */
export const nationTag = (nationality: string) =>
  NATION_CODES[nationality] ?? nationality.slice(0, 3).toUpperCase();

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function timeAgo(iso: string, now = Date.now()) {
  const mins = Math.round((now - +new Date(iso)) / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return days === 1 ? "yesterday" : `${days}d ago`;
}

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

export const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};
