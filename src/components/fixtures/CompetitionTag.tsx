import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  LaLiga: "border-grana/50 text-[#ff6b93]",
  "Champions League": "border-blau/60 text-[#7fb2ff]",
  "Copa del Rey": "border-senyera/50 text-senyera",
};

export function CompetitionTag({ competition }: { competition: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border px-2.5 py-0.5 font-mono text-[0.65rem] tracking-[0.15em] uppercase",
        styles[competition] ?? "text-chalk border-white/30",
      )}
    >
      {competition}
    </span>
  );
}
