"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      className="from-blau via-grana to-senyera fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r"
      style={{ scaleX }}
    />
  );
}
