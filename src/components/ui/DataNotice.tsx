import { cn } from "@/lib/utils";

const messages: Record<string, string> = {
  "missing-key":
    "Live data isn't connected yet — add FOOTBALL_DATA_API_KEY to the environment variables.",
  "not-in-plan": "This data isn't included in the current football-data.org plan.",
  unavailable:
    "Couldn't reach the live data provider just now. It'll refresh automatically in a minute.",
};

/** Shown in place of a live block when its source fails, so pages never break. */
export function DataNotice({ reason, className }: { reason: string; className?: string }) {
  return (
    <div
      role="status"
      className={cn(
        "text-mist flex items-start gap-3 rounded-2xl border border-dashed border-white/15 p-6 text-sm",
        className,
      )}
    >
      <span className="bg-senyera mt-1.5 h-2 w-2 shrink-0 rounded-full" aria-hidden />
      {messages[reason] ?? messages.unavailable}
    </div>
  );
}
