"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export interface StatsTableRow {
  slug: string;
  name: string;
  number?: number;
  position: string;
  /** Per competition label. */
  comps: Record<string, { goals: number; assists: number; apps?: number }>;
  goals: number;
  assists: number;
  penalties: number;
}

type SortKey = "name" | "goals" | "assists" | "ga" | "penalties";

/** The full numbers behind the leaderboards — sortable, and the accessible table view. */
export function StatsTable({
  rows,
  competitions,
}: {
  rows: StatsTableRow[];
  competitions: string[];
}) {
  const [sort, setSort] = useState<Sort>({ key: "ga", dir: -1 });

  const sorted = useMemo(() => {
    const val = (r: StatsTableRow) =>
      sort.key === "name" ? r.name : sort.key === "ga" ? r.goals + r.assists : r[sort.key];
    return [...rows].sort((a, b) => {
      const x = val(a);
      const y = val(b);
      const c =
        typeof x === "string" ? x.localeCompare(y as string) : (x as number) - (y as number);
      return c * sort.dir || b.goals - a.goals;
    });
  }, [rows, sort]);

  const onSort = (k: SortKey) =>
    setSort((s) => ({
      key: k,
      dir: s.key === k ? ((s.dir * -1) as 1 | -1) : k === "name" ? 1 : -1,
    }));

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10" data-lenis-prevent>
      <table className="w-full min-w-[720px] text-left text-sm">
        <caption className="sr-only">
          Barça goal contributions this season, by player and competition
        </caption>
        <thead className="text-mist bg-white/[0.04] font-mono text-[0.62rem] tracking-widest">
          <tr>
            <Th sort={sort} onSort={onSort} k="name" className="pl-5">
              Player
            </Th>
            {competitions.map((c) => (
              <th key={c} className="px-3 py-3 text-center font-medium uppercase">
                {c}
                <span className="block text-[0.55rem] opacity-70">G · A · Apps</span>
              </th>
            ))}
            <Th sort={sort} onSort={onSort} k="goals" className="text-center">
              Goals
            </Th>
            <Th sort={sort} onSort={onSort} k="assists" className="text-center">
              Assists
            </Th>
            <Th sort={sort} onSort={onSort} k="ga" className="text-center">
              G+A
            </Th>
            <Th sort={sort} onSort={onSort} k="penalties" className="pr-5 text-center">
              Pens
            </Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {sorted.map((r) => (
            <tr key={r.slug} className="transition-colors hover:bg-white/[0.03]">
              <td className="py-3 pr-3 pl-5">
                <Link
                  href={`/squad/${r.slug}/`}
                  className="hover:text-senyera flex items-center gap-3 font-medium transition-colors"
                >
                  <span className="text-mist w-6 font-mono text-xs tabular-nums">
                    {r.number ?? ""}
                  </span>
                  {r.name}
                  <span className="text-mist hidden font-mono text-[0.6rem] tracking-widest uppercase md:inline">
                    {r.position}
                  </span>
                </Link>
              </td>
              {competitions.map((c) => {
                const line = r.comps[c];
                return (
                  <td
                    key={c}
                    className="text-mist px-3 py-3 text-center font-mono text-xs tabular-nums"
                  >
                    {line ? `${line.goals} · ${line.assists} · ${line.apps ?? "—"}` : "—"}
                  </td>
                );
              })}
              <td className="font-display px-3 py-3 text-center text-xl font-bold tabular-nums">
                {r.goals}
              </td>
              <td className="font-display px-3 py-3 text-center text-xl font-bold tabular-nums">
                {r.assists}
              </td>
              <td className="font-display text-chalk px-3 py-3 text-center text-xl font-bold tabular-nums">
                {r.goals + r.assists}
              </td>
              <td className="text-mist py-3 pr-5 pl-3 text-center tabular-nums">{r.penalties}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Sort = { key: SortKey; dir: 1 | -1 };

function Th({
  k,
  sort,
  onSort,
  children,
  className,
}: {
  k: SortKey;
  sort: Sort;
  onSort: (k: SortKey) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const active = sort.key === k;
  return (
    <th
      aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}
      className={cn("px-3 py-3 font-medium", className)}
    >
      <button
        type="button"
        onClick={() => onSort(k)}
        className={cn(
          "inline-flex items-center gap-1 uppercase transition-colors",
          active ? "text-chalk" : "hover:text-chalk",
        )}
      >
        {children}
        <span aria-hidden className={cn("text-[0.6rem]", !active && "opacity-0")}>
          {sort.dir === 1 ? "▲" : "▼"}
        </span>
      </button>
    </th>
  );
}
