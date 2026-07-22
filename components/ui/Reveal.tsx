"use client";

import { motion } from "motion/react";
import { riseIn, viewportOnce } from "@/lib/motion";

/**
 * Scroll-triggered entrance for a single block. Wrap anything that should
 * arrive as the user reaches it; use `delay` to offset siblings by hand when a
 * full stagger container would be overkill.
 */
export default function Reveal({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={className}
      variants={riseIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
