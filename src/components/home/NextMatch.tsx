"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getUpcoming } from "@/data/fixtures";
import { CompetitionTag } from "@/components/fixtures/CompetitionTag";
import { TeamBadge } from "@/components/fixtures/TeamBadge";
import { formatDate, formatKickoff } from "@/lib/utils";
import type { Fixture } from "@/types";
import { BUILD_TIME } from "@/hooks/useClientNow";

function useNow(interval = 1000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}

function split(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    mins: Math.floor((s % 3600) / 60),
    secs: s % 60,
  };
}

/**
 * The next fixture is resolved in the browser so the countdown stays honest
 * on a statically exported site, no rebuild needed when a match passes.
 */
export function NextMatch() {
  const now = useNow();
  // Before hydration, use the build time so server and client markup match.
  const upcoming: Fixture[] = getUpcoming(now ?? BUILD_TIME);
  const next = upcoming[0];

  if (!next) {
    return (
      <div className="text-mist rounded-3xl border border-white/10 p-10 text-center">
        No fixtures scheduled — the calendar will be updated soon.
      </div>
    );
  }

  const kickoff = new Date(next.date);
  const live = now && !next.timeTbc && now >= kickoff && +now - +kickoff < 2 * 3600 * 1000;
  const t = split(now ? +kickoff - +now : 0);
  const home = next.venue === "home";

  return (
    <div className="from-blau-deep via-ink to-grana-deep relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br">
      <div
        aria-hidden
        className="stripes absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,black,transparent)] opacity-[0.08]"
      />
      <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">Proper partit</p>
            <CompetitionTag competition={next.competition} />
            <span className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
              {next.round}
            </span>
          </div>

          <div className="mt-8 flex items-center gap-4 sm:gap-6">
            <TeamBadge
              code={home ? "FCB" : next.opponentShort}
              barca={home}
              className="h-16 w-16 text-xl sm:h-20 sm:w-20"
            />
            <span className="text-mist font-mono text-sm">vs</span>
            <TeamBadge
              code={home ? next.opponentShort : "FCB"}
              barca={!home}
              className="h-16 w-16 text-xl sm:h-20 sm:w-20"
            />
          </div>
          <h3 className="mt-6 text-5xl font-extrabold sm:text-6xl">
            {home ? "Barça" : next.opponent} <span className="text-mist">v</span>{" "}
            {home ? next.opponent : "Barça"}
          </h3>
          <p className="text-mist mt-4 font-mono text-xs tracking-[0.18em] uppercase">
            {formatDate(next.date, { weekday: "long" })} ·{" "}
            {next.timeTbc ? "Kick-off TBC" : `${formatKickoff(next.date)} CET`} · {next.stadium}
          </p>
        </div>

        <div>
          {live ? (
            <div className="flex items-center gap-4">
              <span className="animate-pulse-dot h-3 w-3 rounded-full bg-[#ff3b6b]" />
              <span className="font-display text-6xl font-extrabold uppercase">Live now</span>
            </div>
          ) : next.timeTbc ? (
            <p className="font-display text-chalk/80 text-4xl font-bold uppercase">
              Kick-off time to be confirmed by LaLiga
            </p>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-3" aria-label="Countdown to kick-off">
              {(
                [
                  ["days", t.days],
                  ["hrs", t.hours],
                  ["min", t.mins],
                  ["sec", t.secs],
                ] as const
              ).map(([label, value]) => (
                <div
                  key={label}
                  className="bg-night/50 rounded-2xl border border-white/10 px-2 py-4 text-center backdrop-blur"
                >
                  <div className="font-display relative h-14 overflow-hidden text-5xl font-extrabold tabular-nums sm:h-16 sm:text-6xl">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={now ? value : "x"}
                        className="block"
                        initial={{ y: "-100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        {now ? String(value).padStart(2, "0") : "--"}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="text-mist mt-1 font-mono text-[0.6rem] tracking-[0.2em] uppercase">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}
          <Link
            href="/fixtures/"
            className="group text-mist hover:text-chalk mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase"
          >
            Full calendar <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
