"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLiveFeed, type LiveFeed } from "@/hooks/useLiveFeed";
import { liveLabel, scoreline } from "@/lib/fixtures";
import { TeamBadge } from "@/components/fixtures/TeamBadge";
import type { Fixture } from "@/types";

/** The big scoreline on a match page; updates itself while the match is live. */
export function LiveScore({ initial }: { initial: Fixture }) {
  const router = useRouter();
  const watching = initial.status === "live" || initial.status === "scheduled";
  const [seed] = useState<LiveFeed>(() => ({ match: initial, recent: null }));
  const feed = useLiveFeed(seed);

  // Pick up this match from the feed (it's either the live/next match or the recent result).
  const fromFeed = [feed?.match, feed?.recent].find((m) => m?.id === initial.id);
  const f = watching && fromFeed ? fromFeed : initial;

  // When the final whistle arrives, re-render the page so the share panel appears.
  useEffect(() => {
    if (initial.status !== "finished" && f.status === "finished") router.refresh();
  }, [f.status, initial.status, router]);

  const s = scoreline(f);
  const showScore = f.status === "live" || f.status === "finished";

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 h-6">
        {f.status === "live" && (
          <span className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#ff8aa8] uppercase">
            <span className="animate-pulse-dot h-2.5 w-2.5 rounded-full bg-[#ff3b6b]" />
            {liveLabel(f)} · refreshes every 30s
          </span>
        )}
        {f.status === "finished" && (
          <span className="bg-senyera text-night rounded-full px-3 py-1 font-mono text-[0.68rem] tracking-[0.2em] uppercase">
            Full time
          </span>
        )}
      </div>

      <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-10">
        <Side name={s.homeName} crest={s.homeCrest} align="end" />
        <div className="font-display text-center text-[4rem] leading-none font-extrabold tabular-nums sm:text-[10rem]">
          {showScore ? (
            <span className="inline-flex items-center gap-1 sm:gap-4">
              <Digit value={s.homeGoals} />
              <span className="text-mist text-[0.55em]">–</span>
              <Digit value={s.awayGoals} />
            </span>
          ) : (
            <span className="text-mist text-5xl sm:text-7xl">vs</span>
          )}
        </div>
        <Side name={s.awayName} crest={s.awayCrest} align="start" />
      </div>
    </div>
  );
}

function Side({ name, crest, align }: { name: string; crest?: string; align: "start" | "end" }) {
  const barca = name === "Barça";
  return (
    <div
      className={`flex flex-col items-center gap-4 ${align === "end" ? "sm:items-end" : "sm:items-start"}`}
    >
      <TeamBadge
        code={name.slice(0, 3)}
        crest={crest}
        barca={barca}
        className="h-14 w-14 sm:h-28 sm:w-28"
      />
      <span
        className={`font-display text-center text-lg leading-tight font-bold break-words uppercase sm:text-4xl ${barca ? "text-senyera" : ""}`}
      >
        {name}
      </span>
    </div>
  );
}

/** A goal flips the number in, like a stadium scoreboard. */
function Digit({ value }: { value: number }) {
  return (
    <span className="relative inline-block overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className="inline-block"
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
