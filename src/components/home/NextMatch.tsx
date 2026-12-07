"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CompetitionTag } from "@/components/fixtures/CompetitionTag";
import { TeamBadge } from "@/components/fixtures/TeamBadge";
import { LIVE } from "@/lib/config";
import { formatDate, formatKickoff } from "@/lib/utils";
import type { Fixture } from "@/types";

function useNow(interval = 1000) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, interval);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [interval]);
  return now;
}

/**
 * Keeps the featured match fresh while the tab is open. Polls our own cached
 * /api/live endpoint (never the provider directly): every 30s while the match is
 * live or about to start, every 5 minutes otherwise, and not at all while the
 * tab is hidden.
 */
function useLiveMatch(initial?: Fixture) {
  const [match, setMatch] = useState(initial);

  useEffect(() => {
    let cancelled = false;
    const soon = (m?: Fixture) =>
      !!m && (m.status === "live" || +new Date(m.date) - Date.now() < 15 * 60_000);

    const timer = setTimeout(
      async () => {
        if (document.hidden) {
          // Re-arm by "changing" nothing: a fresh object re-runs this effect.
          if (!cancelled) setMatch((m) => (m ? { ...m } : m));
          return;
        }
        try {
          const res = await fetch("/api/live/", { cache: "no-store" });
          const body = res.ok ? ((await res.json()) as { match?: Fixture }) : null;
          if (!cancelled) setMatch((m) => (body ? body.match : m ? { ...m } : m));
        } catch {
          if (!cancelled) setMatch((m) => (m ? { ...m } : m));
        }
      },
      soon(match) ? LIVE.pollMs : 5 * 60_000,
    );

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [match]);

  return match;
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

export function NextMatch({ initial }: { initial?: Fixture }) {
  const now = useNow();
  const next = useLiveMatch(initial);

  if (!next) {
    return (
      <div className="text-mist rounded-3xl border border-white/10 p-10 text-center">
        No upcoming fixtures announced yet — check back soon.
      </div>
    );
  }

  const isLive = next.status === "live";
  const kickoff = new Date(next.date);
  const t = split(now ? +kickoff - +now : 0);
  const home = next.venue === "home";
  const opp = { code: next.opponentShort, crest: next.opponentCrest };
  const us = { code: "FCB", crest: next.barcaCrest, barca: true };

  return (
    <div className="from-blau-deep via-ink to-grana-deep relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br">
      <div
        aria-hidden
        className="stripes absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,black,transparent)] opacity-[0.08]"
      />
      <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">{isLive ? "En directe" : "Proper partit"}</p>
            <CompetitionTag competition={next.competition} />
            <span className="text-mist font-mono text-[0.65rem] tracking-widest uppercase">
              {next.round}
            </span>
          </div>

          <div className="mt-8 flex items-center gap-4 sm:gap-6">
            <TeamBadge {...(home ? us : opp)} className="h-16 w-16 text-xl sm:h-20 sm:w-20" />
            <span className="text-mist font-mono text-sm">vs</span>
            <TeamBadge {...(home ? opp : us)} className="h-16 w-16 text-xl sm:h-20 sm:w-20" />
          </div>
          <h3 className="mt-6 text-5xl font-extrabold sm:text-6xl">
            {home ? "Barça" : next.opponent} <span className="text-mist">v</span>{" "}
            {home ? next.opponent : "Barça"}
          </h3>
          <p className="text-mist mt-4 font-mono text-xs tracking-[0.18em] uppercase">
            {formatDate(next.date, { weekday: "long" })} ·{" "}
            {next.timeTbc ? "Kick-off TBC" : `${formatKickoff(next.date)} CET`}
            {next.stadium ? ` · ${next.stadium}` : ""}
          </p>
        </div>

        <div>
          {next.timeTbc && !isLive ? (
            <p className="font-display text-chalk/80 text-4xl font-bold uppercase">
              Kick-off time to be confirmed by LaLiga
            </p>
          ) : isLive ? (
            <div>
              <div className="flex items-center gap-3">
                <span className="animate-pulse-dot h-3 w-3 rounded-full bg-[#ff3b6b]" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#ff8aa8] uppercase">
                  Live
                </span>
              </div>
              <p className="font-display mt-3 text-8xl font-extrabold tabular-nums">
                {next.score ? `${next.score[0]}–${next.score[1]}` : "0–0"}
              </p>
              <p className="text-mist mt-2 font-mono text-[0.62rem] tracking-widest uppercase">
                Barça score first · refreshes every 30s
              </p>
            </div>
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
