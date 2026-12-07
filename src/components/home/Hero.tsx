"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { StadiumArt } from "@/components/art/StadiumArt";
import { Container } from "@/components/ui/Container";
import { ordinal } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

function SplitWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="-mt-[0.18em] inline-block overflow-hidden pt-[0.18em] pb-[0.08em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {word}
      </motion.span>
    </span>
  );
}

export function Hero({
  season,
  points,
  position,
}: {
  season: string;
  points?: number;
  position?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-20 sm:pb-28"
    >
      <motion.div className="absolute inset-0 -top-[5%] h-[115%]" style={{ y: bgY }}>
        <motion.div
          className="h-full w-full"
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease }}
        >
          <StadiumArt />
        </motion.div>
      </motion.div>
      <div
        aria-hidden
        className="from-night via-night/40 absolute inset-0 bg-gradient-to-t to-transparent"
      />

      <Container className="relative">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            className="eyebrow mb-10 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="bg-senyera inline-block h-px w-10" />
            Season {season}
            {position !== undefined &&
              ` · ${position === 1 ? "Top of LaLiga" : `${ordinal(position)} in LaLiga`} · ${points} pts`}
          </motion.p>

          <h1 className="text-[17vw] leading-[0.82] font-extrabold sm:text-[11rem] lg:text-[13rem]">
            <SplitWord word="Més" delay={0.1} /> <SplitWord word="que" delay={0.18} />
            <br />
            <span className="to-senyera bg-gradient-to-r from-[#5b9bff] via-[#ff5c8a] bg-clip-text text-transparent">
              <SplitWord word="un club" delay={0.26} />
            </span>
          </h1>

          <motion.div
            className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease }}
          >
            <p className="text-chalk/80 max-w-md text-lg leading-relaxed">
              Fixtures, the squad, every signing and every season — a home for culers, made by one.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/fixtures/"
                className="group bg-chalk text-night relative overflow-hidden rounded-full px-7 py-3.5 font-mono text-xs font-medium tracking-[0.18em] uppercase"
              >
                <span className="bg-senyera ease-out-expo absolute inset-0 translate-y-full transition-transform duration-500 group-hover:translate-y-0" />
                <span className="relative">Next matches</span>
              </Link>
              <Link
                href="/squad/"
                className="hover:border-chalk rounded-full border border-white/25 px-7 py-3.5 font-mono text-xs tracking-[0.18em] uppercase transition-colors duration-300 hover:bg-white/5"
              >
                Meet the squad
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        aria-hidden
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-mist font-mono text-[0.6rem] tracking-[0.3em] uppercase">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="bg-senyera absolute inset-x-0 top-0 h-1/2"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
