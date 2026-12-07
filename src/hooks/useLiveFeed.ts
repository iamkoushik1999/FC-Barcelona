"use client";

import { useEffect, useState } from "react";
import { LIVE } from "@/lib/config";
import type { Fixture } from "@/types";

export interface LiveFeed {
  match: Fixture | null;
  recent: Fixture | null;
}

/** Is there something worth checking often? (live, or kicking off within 15 min) */
const isHot = (f: LiveFeed | null) =>
  !!f?.match &&
  (f.match.status === "live" ||
    (!f.match.timeTbc && Math.abs(+new Date(f.match.date) - Date.now()) < 15 * 60_000));

/**
 * Polls our cached /api/live endpoint — every 30s around a match, every 5 min
 * otherwise, never while the tab is hidden. Every component that needs live
 * data shares the browser's HTTP cache, so this stays cheap.
 */
export function useLiveFeed(initial: LiveFeed | null = null) {
  const [feed, setFeed] = useState<LiveFeed | null>(initial);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = async (current: LiveFeed | null) => {
      let next = current;
      if (!document.hidden) {
        try {
          const res = await fetch("/api/live/");
          if (res.ok) next = (await res.json()) as LiveFeed;
        } catch {
          /* keep what we have */
        }
      }
      if (cancelled) return;
      setFeed(next);
      timer = setTimeout(() => tick(next), isHot(next) ? LIVE.pollMs : 5 * 60_000);
    };

    // Fetch straight away when we have nothing, otherwise wait one interval.
    timer = setTimeout(
      () => tick(initial),
      initial ? (isHot(initial) ? LIVE.pollMs : 5 * 60_000) : 0,
    );
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [initial]);

  return feed;
}
