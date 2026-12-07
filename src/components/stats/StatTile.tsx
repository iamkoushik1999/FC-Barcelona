import { cn } from "@/lib/utils";

/** A headline number with its label — the KPI-row building block. */
export function StatTile({
  label,
  value,
  sub,
  className,
}: {
  label: string;
  value: React.ReactNode;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cn("bg-night p-6", className)}>
      <dt className="text-mist font-mono text-[0.65rem] tracking-[0.18em] uppercase">{label}</dt>
      <dd className="font-display mt-2 text-6xl leading-none font-extrabold tabular-nums">
        {value}
      </dd>
      {sub && <p className="text-mist mt-2 text-xs">{sub}</p>}
    </div>
  );
}
