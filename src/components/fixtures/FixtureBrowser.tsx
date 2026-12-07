"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Fixture } from "@/types";
import { splitFixtures } from "@/lib/fixtures";
import { cn } from "@/lib/utils";
import { FixtureRow } from "./FixtureRow";

type Tab = "upcoming" | "results";

export function FixtureBrowser({ fixtures }: { fixtures: Fixture[] }) {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [comp, setComp] = useState<string>("All");

  const competitions = useMemo(
    () => ["All", ...Array.from(new Set(fixtures.map((f) => f.competition)))],
    [fixtures],
  );
  const { live, upcoming, results } = splitFixtures(fixtures);
  const list = (tab === "upcoming" ? [...live, ...upcoming] : results).filter(
    (f) => comp === "All" || f.competition === comp,
  );

  return (
    <div>
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" className="inline-flex rounded-full border border-white/10 p-1">
          {(["upcoming", "results"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={cn(
                "relative rounded-full px-6 py-2.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors",
                tab === t ? "text-night" : "text-mist hover:text-chalk",
              )}
            >
              {tab === t && (
                <motion.span
                  layoutId="fixture-tab"
                  className="bg-chalk absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">
                {t === "upcoming"
                  ? `Upcoming · ${live.length + upcoming.length}`
                  : `Results · ${results.length}`}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {competitions.map((c) => (
            <button
              key={c}
              onClick={() => setComp(c)}
              aria-pressed={comp === c}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-[0.68rem] tracking-[0.15em] uppercase transition-all",
                comp === c
                  ? "border-senyera bg-senyera/10 text-senyera"
                  : "text-mist border-white/10 hover:border-white/30",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <motion.ul layout className="space-y-4">
        <AnimatePresence mode="popLayout">
          {list.map((f, i) => (
            <motion.li
              key={f.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  delay: Math.min(i, 10) * 0.04,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                },
              }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
            >
              <FixtureRow fixture={f} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && (
        <p className="text-mist rounded-2xl border border-dashed border-white/15 p-10 text-center">
          Nothing here yet for this filter.
        </p>
      )}
    </div>
  );
}
