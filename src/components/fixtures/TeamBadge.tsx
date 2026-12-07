import { cn } from "@/lib/utils";

/** Neutral circular badge using the opponent's short code (no third-party crests). */
export function TeamBadge({
  code,
  barca,
  className,
}: {
  code: string;
  barca?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-display relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full text-base font-extrabold tracking-wide uppercase",
        barca
          ? "stripes text-chalk ring-senyera/70 ring-2"
          : "text-chalk bg-white/8 ring-1 ring-white/15",
        className,
      )}
    >
      <span className="relative drop-shadow">{barca ? "FCB" : code}</span>
    </span>
  );
}
