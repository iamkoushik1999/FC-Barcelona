/* eslint-disable @next/next/no-img-element -- remote crests are tiny SVG/PNGs; skip the optimiser */
import { cn } from "@/lib/utils";

interface Props {
  code: string;
  crest?: string;
  barca?: boolean;
  className?: string;
}

/** Opponent crest from the API (identification only), or our own stripes badge for Barça. */
export function TeamBadge({ code, crest, barca, className }: Props) {
  return (
    <span
      className={cn(
        "font-display relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full text-base font-extrabold tracking-wide uppercase",
        barca
          ? "stripes text-chalk ring-senyera/70 ring-2"
          : "text-chalk bg-white/[0.06] ring-1 ring-white/15",
        className,
      )}
    >
      {barca ? (
        <span className="relative drop-shadow">FCB</span>
      ) : crest ? (
        <img src={crest} alt="" loading="lazy" className="h-[62%] w-[62%] object-contain" />
      ) : (
        <span className="relative">{code}</span>
      )}
    </span>
  );
}
