/* eslint-disable @next/next/no-img-element -- tiny remote crests */
import type { StandingRow } from "@/types";
import { Monogram } from "@/components/art/Monogram";
import { cn } from "@/lib/utils";

const formStyle = { W: "bg-emerald-400", D: "bg-white/40", L: "bg-[#ff3b6b]" };

/**
 * LaLiga table. `compact` shows the top four plus Barça's neighbours —
 * enough context for the home page without the full 20 rows.
 */
export function StandingsTable({ rows, compact }: { rows: StandingRow[]; compact?: boolean }) {
  // The free API plan doesn't return form; only show the column when there's data.
  const showForm = !compact && rows.some((r) => r.form.length > 0);
  let visible = rows;
  if (compact) {
    const b = rows.findIndex((r) => r.isBarca);
    const keep = new Set([0, 1, 2, 3, b - 1, b, b + 1].filter((i) => i >= 0 && i < rows.length));
    visible = rows.filter((_, i) => keep.has(i));
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10" data-lenis-prevent>
      <table className="w-full text-left text-sm">
        <thead className="text-mist bg-white/[0.04] font-mono text-[0.62rem] tracking-widest uppercase">
          <tr>
            <th className="w-10 px-4 py-3 font-medium">#</th>
            <th className="px-2 py-3 font-medium">Club</th>
            <th className="px-2 py-3 text-center font-medium">P</th>
            {!compact && (
              <>
                <th className="hidden px-2 py-3 text-center font-medium sm:table-cell">W</th>
                <th className="hidden px-2 py-3 text-center font-medium sm:table-cell">D</th>
                <th className="hidden px-2 py-3 text-center font-medium sm:table-cell">L</th>
              </>
            )}
            <th className="px-2 py-3 text-center font-medium">GD</th>
            <th className="px-4 py-3 text-center font-medium">Pts</th>
            {showForm && <th className="hidden px-4 py-3 font-medium md:table-cell">Form</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {visible.map((r, i) => {
            const gap = compact && i > 0 && r.position - visible[i - 1].position > 1;
            return (
              <tr
                key={r.tla || r.team}
                className={cn(
                  "transition-colors",
                  r.isBarca
                    ? "from-grana/25 via-blau/15 bg-gradient-to-r to-transparent"
                    : "hover:bg-white/[0.03]",
                  gap && "border-t-2 border-dashed border-white/15",
                )}
              >
                <td
                  className={cn(
                    "px-4 py-3 font-mono text-xs",
                    r.position <= 4 ? "text-senyera" : "text-mist",
                  )}
                >
                  {r.position}
                </td>
                <td className="px-2 py-3">
                  <span className="flex items-center gap-3">
                    {r.isBarca && !r.crest ? (
                      <Monogram className="h-5 w-5" />
                    ) : (
                      r.crest && (
                        <img
                          src={r.crest}
                          alt=""
                          loading="lazy"
                          className="h-5 w-5 object-contain"
                        />
                      )
                    )}
                    <span className={cn("font-medium", r.isBarca && "text-senyera font-bold")}>
                      {r.teamShort}
                    </span>
                  </span>
                </td>
                <td className="px-2 py-3 text-center tabular-nums">{r.played}</td>
                {!compact && (
                  <>
                    <td className="hidden px-2 py-3 text-center tabular-nums sm:table-cell">
                      {r.won}
                    </td>
                    <td className="hidden px-2 py-3 text-center tabular-nums sm:table-cell">
                      {r.drawn}
                    </td>
                    <td className="hidden px-2 py-3 text-center tabular-nums sm:table-cell">
                      {r.lost}
                    </td>
                  </>
                )}
                <td className="text-mist px-2 py-3 text-center tabular-nums">
                  {r.goalDifference > 0 ? `+${r.goalDifference}` : r.goalDifference}
                </td>
                <td className="font-display px-4 py-3 text-center text-lg font-bold tabular-nums">
                  {r.points}
                </td>
                {showForm && (
                  <td className="hidden px-4 py-3 md:table-cell">
                    <span className="flex gap-1">
                      {r.form.slice(-5).map((f, j) => (
                        <span
                          key={j}
                          title={f}
                          className={cn("h-2 w-2 rounded-full", formStyle[f])}
                        />
                      ))}
                    </span>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
