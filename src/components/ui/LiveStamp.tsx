import { formatKickoff } from "@/lib/utils";

/** Small "updated 14:32" stamp so visitors can see the data is fresh. */
export function LiveStamp({ at, note }: { at: string; note?: string }) {
  return (
    <p className="text-mist/80 flex items-center gap-2 font-mono text-[0.62rem] tracking-widest uppercase">
      <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
      Live data · updated {formatKickoff(at)} CET{note ? ` · ${note}` : ""}
    </p>
  );
}
