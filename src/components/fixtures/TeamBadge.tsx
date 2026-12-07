/* eslint-disable @next/next/no-img-element -- remote crests are tiny SVG/PNGs; skip the optimiser */
import { cn } from "@/lib/utils";

interface Props {
  code: string;
  crest?: string;
  barca?: boolean;
  className?: string;
}

/**
 * Club crest from the data provider, shown for identification next to scores.
 * Falls back to the short code (or blaugrana stripes for Barça) if no crest is available.
 */
export function TeamBadge({ code, crest, barca, className }: Props) {
  return (
    <span
      className={cn(
        "font-display relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full text-base font-extrabold tracking-wide uppercase",
        barca && !crest && "stripes",
        barca ? "ring-senyera/70 ring-2" : "ring-1 ring-white/15",
        crest || !barca ? "text-chalk bg-white/[0.06]" : "text-chalk",
        className,
      )}
    >
      {crest ? (
        <img src={crest} alt="" loading="lazy" className="h-[62%] w-[62%] object-contain" />
      ) : (
        <span className={cn("relative", barca && "drop-shadow")}>{code}</span>
      )}
    </span>
  );
}
