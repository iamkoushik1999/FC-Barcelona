"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Opening lines of the club anthem, with an instant Catalan ⇄ English toggle. */
const VERSIONS = {
  ca: { label: "Català", lines: ["Tot el camp", "és un clam,", "som la gent blaugrana."] },
  en: {
    label: "English",
    lines: ["The whole stadium", "is one roar,", "we are the blaugrana people."],
  },
} as const;

type Lang = keyof typeof VERSIONS;

export function AnthemQuote() {
  const [lang, setLang] = useState<Lang>("ca");
  const v = VERSIONS[lang];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="eyebrow">Cant del Barça</p>
        <div
          role="group"
          aria-label="Anthem language"
          className="flex rounded-full border border-white/15 p-0.5 font-mono text-[0.6rem] tracking-widest"
        >
          {(Object.keys(VERSIONS) as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              title={VERSIONS[l].label}
              className={cn(
                "relative rounded-full px-2.5 py-1 uppercase transition-colors",
                lang === l ? "text-night" : "text-mist hover:text-chalk",
              )}
            >
              {lang === l && (
                <motion.span
                  layoutId="anthem-lang"
                  className="bg-senyera absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{l === "ca" ? "CA" : "EN"}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Fixed height so the footer doesn't jump when the text swaps. */}
      <div className="relative min-h-[5.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={lang}
            lang={lang}
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-chalk/90 text-2xl leading-tight uppercase"
          >
            “{v.lines[0]}
            <br />
            {v.lines[1]}
            <br />
            {v.lines[2]}”
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <p aria-live="polite" className="sr-only">
        Showing the anthem in {v.label}
      </p>
    </div>
  );
}
