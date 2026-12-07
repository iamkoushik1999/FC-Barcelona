"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLiveFeed } from "@/hooks/useLiveFeed";
import { liveLabel, scoreline } from "@/lib/fixtures";

/**
 * Floating pill on every page while Barça are playing, and for a few hours after
 * full time (with a shortcut to share the result). Hidden on that match's own page.
 */
export function LiveBar() {
  const feed = useLiveFeed();
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState<string | null>(null);

  const live = feed?.match?.status === "live" ? feed.match : null;
  const f = live ?? feed?.recent ?? null;
  const show = !!f && dismissed !== f.id + f.status && !pathname.startsWith(`/match/${f.id}`);
  const s = f ? scoreline(f) : null;

  return (
    <AnimatePresence>
      {show && f && s && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
        >
          <div className="bg-night/90 flex items-center gap-1 rounded-full border border-white/15 py-1.5 pr-1.5 pl-4 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <Link href={`/match/${f.id}/`} className="flex items-center gap-3 pr-2">
              {live ? (
                <span className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] text-[#ff8aa8] uppercase">
                  <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[#ff3b6b]" />
                  {liveLabel(f)}
                </span>
              ) : (
                <span className="text-senyera font-mono text-[0.62rem] tracking-[0.18em] uppercase">
                  FT
                </span>
              )}
              <span className="font-display text-lg font-bold whitespace-nowrap uppercase sm:text-xl">
                {s.homeName}{" "}
                <span className="tabular-nums">
                  {s.homeGoals}–{s.awayGoals}
                </span>{" "}
                {s.awayName}
              </span>
            </Link>
            {!live && (
              <Link
                href={`/match/${f.id}/#share`}
                className="bg-chalk text-night hover:bg-senyera rounded-full px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] uppercase transition-colors"
              >
                Share
              </Link>
            )}
            <button
              type="button"
              aria-label="Hide"
              onClick={() => setDismissed(f.id + f.status)}
              className="text-mist hover:text-chalk grid h-7 w-7 place-items-center rounded-full"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
