import Link from "next/link";

export interface MeterRow {
  key: string;
  name: string;
  href?: string;
  value: number;
  /** Shown in the hover tooltip, e.g. "15 apps · 1.40 per game". */
  detail?: string;
}

/**
 * Ranked leaderboard: a name, a bar and a figure per row, bars on one baseline.
 * Single hue (validated against the dark surface); the figure is printed in text
 * ink, never the bar colour. Hovering a row shows its detail.
 */
export function MeterList({
  title,
  unit,
  rows,
}: {
  title: string;
  unit: string;
  rows: MeterRow[];
}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <figure>
      <figcaption className="mb-5 flex items-baseline justify-between border-b border-white/10 pb-3">
        <span className="font-display text-3xl font-bold uppercase">{title}</span>
        <span className="text-mist font-mono text-[0.62rem] tracking-widest uppercase">{unit}</span>
      </figcaption>
      {rows.length ? (
        <ol className="space-y-1">
          {rows.map((r, i) => {
            const inner = (
              <>
                <span className="text-mist w-5 shrink-0 font-mono text-xs tabular-nums">
                  {i + 1}
                </span>
                <span className="w-32 shrink-0 truncate text-sm font-medium sm:w-40">{r.name}</span>
                <span className="relative h-2.5 flex-1 rounded-full bg-[#c99212]/12">
                  <span
                    className="bg-senyera-deep absolute inset-y-0 left-0 rounded-full transition-[width] duration-700"
                    style={{ width: `${(r.value / max) * 100}%` }}
                  />
                </span>
                <span className="font-display w-8 shrink-0 text-right text-2xl font-bold tabular-nums">
                  {r.value}
                </span>
                {r.detail && (
                  <span
                    role="tooltip"
                    className="bg-chalk text-night pointer-events-none absolute -top-8 right-0 z-10 rounded-md px-2 py-1 font-mono text-[0.65rem] whitespace-nowrap opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {r.detail}
                  </span>
                )}
              </>
            );
            const cls =
              "group relative flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-white/[0.04]";
            return (
              <li key={r.key}>
                {r.href ? (
                  <Link
                    href={r.href}
                    className={cls}
                    aria-label={`${r.name}: ${r.value} ${unit}${r.detail ? `, ${r.detail}` : ""}`}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="text-mist text-sm">Nobody yet.</p>
      )}
    </figure>
  );
}
