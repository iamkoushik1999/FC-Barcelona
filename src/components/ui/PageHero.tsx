"use client";

import { motion } from "motion/react";
import { Container } from "./Container";

interface Props {
  eyebrow: string;
  title: string;
  catalan?: string;
  intro?: string;
  children?: React.ReactNode;
}

/** Header band for inner pages — stripes bleed in from the right edge. */
export function PageHero({ eyebrow, title, catalan, intro, children }: Props) {
  return (
    <section className="grain relative overflow-hidden border-b border-white/10 pt-36 pb-14 sm:pt-44 sm:pb-20">
      <motion.div
        aria-hidden
        className="stripes absolute inset-y-0 right-0 w-[45%] [mask-image:linear-gradient(to_left,black,transparent)] opacity-20"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 0.2 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      {catalan && (
        <span
          aria-hidden
          className="font-display pointer-events-none absolute right-4 -bottom-6 text-[22vw] leading-none font-extrabold text-white/[0.03] uppercase sm:text-[14rem]"
        >
          {catalan}
        </span>
      )}
      <Container className="relative">
        <motion.p
          className="eyebrow mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="max-w-4xl text-6xl font-extrabold sm:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>
        {intro && (
          <motion.p
            className="text-mist mt-6 max-w-2xl text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {intro}
          </motion.p>
        )}
        {children}
      </Container>
    </section>
  );
}
