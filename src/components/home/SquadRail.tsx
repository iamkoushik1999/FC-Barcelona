"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import type { Player } from "@/types";
import { PlayerCard } from "@/components/squad/PlayerCard";

/** A row of players that slides sideways as you scroll down the page. */
export function SquadRail({ players }: { players: Player[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["4%", "-28%"]);

  return (
    <div ref={ref} className="overflow-hidden">
      {/* Desktop: scroll-linked rail. Mobile: native swipe. */}
      <motion.div style={{ x }} className="hidden w-max gap-5 pl-8 md:flex">
        {players.map((p) => (
          <div key={p.slug} className="w-64 shrink-0">
            <PlayerCard player={p} />
          </div>
        ))}
      </motion.div>
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:hidden"
        data-lenis-prevent
      >
        {players.map((p) => (
          <div key={p.slug} className="w-56 shrink-0 snap-start">
            <PlayerCard player={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
