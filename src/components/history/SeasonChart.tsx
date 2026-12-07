"use client";

import { motion } from "motion/react";
import type { Season } from "@/types";

/** Points per season, oldest → newest. Champions bars glow gold. */
export function SeasonChart({ seasons }: { seasons: Season[] }) {
  const data = [...seasons].reverse();
  const max = 100;
  const min = 60;
  return (
    <figure>
      <div
        className="flex h-72 items-end gap-1.5 sm:gap-2.5"
        role="img"
        aria-label="LaLiga points per season, 2008/09 to 2025/26"
      >
        {data.map((s, i) => {
          const h = (((s.points ?? min) - min) / (max - min)) * 100;
          const champ = s.league === 1;
          return (
            <div key={s.season} className="group relative flex h-full flex-1 flex-col justify-end">
              <span className="bg-chalk text-night pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full rounded-md px-2 py-1 font-mono text-[0.65rem] whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100">
                {s.season} · {s.points} pts ·{" "}
                {s.league === 1 ? "Champions" : `${s.league}${s.league === 2 ? "nd" : "rd"}`}
              </span>
              <motion.div
                className={
                  champ
                    ? "from-grana to-senyera rounded-t-sm bg-gradient-to-t"
                    : "from-blau-deep to-blau rounded-t-sm bg-gradient-to-t"
                }
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex gap-1.5 sm:gap-2.5">
        {data.map((s) => (
          <span
            key={s.season}
            className="text-mist flex-1 text-center font-mono text-[0.55rem] sm:text-[0.6rem]"
          >
            {s.season.slice(2, 4)}
          </span>
        ))}
      </div>
      <figcaption className="text-mist mt-5 flex flex-wrap items-center gap-5 font-mono text-[0.65rem] tracking-widest uppercase">
        <span className="flex items-center gap-2">
          <span className="bg-senyera h-2.5 w-2.5 rounded-sm" /> League champions
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-blau h-2.5 w-2.5 rounded-sm" /> Other finish
        </span>
        <span>Axis from 60 pts</span>
      </figcaption>
    </figure>
  );
}
