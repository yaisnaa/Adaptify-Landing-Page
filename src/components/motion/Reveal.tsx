"use client";

import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE, REVEAL_OFFSET } from "@/lib/animation";

/**
 * Level 2 motion: fade + geser kecil saat masuk viewport. Sekali jalan, tidak berulang.
 * Dengan reduced motion, konten langsung tampil (tidak ada animasi).
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: REVEAL_OFFSET, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: DURATION.section, ease: EASE.fluid, delay }}
    >
      {children}
    </motion.div>
  );
}
