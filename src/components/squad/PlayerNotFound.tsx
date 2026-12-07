"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryBtn, StatusPage } from "@/components/ui/StatusPage";

interface Option {
  slug: string;
  name: string;
  number?: number;
  position: string;
}

/** Edit distance between two slugs — small = probably a typo. */
function distance(a: string, b: string) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
  return dp[a.length][b.length];
}

/** Rank players by how closely their slug (or one of its words) matches what was typed. */
function suggest(typed: string, players: Option[]) {
  const words = typed.split("-").filter((w) => w.length > 2);
  return players
    .map((p) => {
      const parts = p.slug.split("-");
      const wordHit = words.some((w) =>
        parts.some((part) => part.startsWith(w) || w.startsWith(part)),
      );
      const d = distance(typed, p.slug);
      return { p, score: wordHit ? Math.min(d, 2) : d };
    })
    .filter(({ score, p }) => score <= Math.max(3, Math.floor(p.slug.length / 3)))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map(({ p }) => p);
}

export function PlayerNotFound({ players }: { players: Option[] }) {
  const pathname = usePathname();
  const typed = decodeURIComponent(pathname.split("/").filter(Boolean).pop() ?? "").toLowerCase();
  const matches = typed ? suggest(typed, players) : [];

  return (
    <StatusPage
      eyebrow="Fora de la convocatòria"
      title="Not in the squad"
      actions={
        <Link href="/squad/" className={primaryBtn}>
          See the full squad
        </Link>
      }
      linksLabel="Did you mean"
      links={matches.map((p) => ({
        href: `/squad/${p.slug}/`,
        label: p.name,
        hint: p.number ? `No. ${p.number} · ${p.position}` : p.position,
      }))}
    >
      We couldn&apos;t find that player in this season&apos;s first-team squad. They may have left
      the club, or the link has a typo.
    </StatusPage>
  );
}
