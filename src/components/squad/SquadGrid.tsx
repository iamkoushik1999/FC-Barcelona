"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Player, Position } from "@/types";
import { positionOrder } from "@/data/players";
import { cn } from "@/lib/utils";
import { PlayerCard } from "./PlayerCard";

const labels: Record<Position, string> = {
  Goalkeeper: "Porters",
  Defender: "Defenses",
  Midfielder: "Migcampistes",
  Forward: "Davanters",
};

export function SquadGrid({ players }: { players: Player[] }) {
  const [filter, setFilter] = useState<Position | "All">("All");
  const groups = positionOrder.filter((p) => filter === "All" || p === filter);

  return (
    <div>
      <div className="bg-night/85 sticky top-20 z-30 -mx-5 mb-12 border-y border-white/10 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-full sm:border sm:px-2">
        <div className="flex gap-1 overflow-x-auto" data-lenis-prevent>
          {(["All", ...positionOrder] as const).map((p) => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              aria-pressed={filter === p}
              className={cn(
                "relative shrink-0 rounded-full px-5 py-2 font-mono text-xs tracking-[0.15em] uppercase transition-colors",
                filter === p ? "text-night" : "text-mist hover:text-chalk",
              )}
            >
              {filter === p && (
                <motion.span
                  layoutId="squad-filter"
                  className="bg-senyera absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{p === "All" ? "Everyone" : `${p}s`}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-20"
        >
          {groups.map((pos) => {
            const list = players
              .filter((p) => p.position === pos)
              .sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
            return (
              <section key={pos} aria-labelledby={`pos-${pos}`}>
                <div className="mb-8 flex items-baseline gap-4">
                  <h2 id={`pos-${pos}`} className="text-5xl font-extrabold">
                    {pos}s
                  </h2>
                  <span className="text-senyera font-mono text-xs tracking-widest uppercase">
                    {labels[pos]}
                  </span>
                  <span className="text-mist ml-auto font-mono text-xs">
                    {String(list.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                  {list.map((p, i) => (
                    <motion.div
                      key={p.slug}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ delay: (i % 4) * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <PlayerCard player={p} />
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
