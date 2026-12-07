import type { Competition } from "@/types";
import { cn } from "@/lib/utils";

const styles: Record<Competition, string> = {
  LaLiga: "border-grana/50 text-[#ff6b93]",
  "Champions League": "border-blau/60 text-[#7fb2ff]",
  "Copa del Rey": "border-senyera/50 text-senyera",
  Supercopa: "border-white/30 text-chalk",
};

export function CompetitionTag({ competition }: { competition: Competition }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] tracking-[0.15em] uppercase",
        styles[competition],
      )}
    >
      {competition}
    </span>
  );
}
