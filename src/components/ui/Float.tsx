"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type FloatProps = {
  children: React.ReactNode;
  className?: string;
  /** Vertical travel in pixels. */
  amplitude?: number;
  /** Seconds per full cycle. */
  duration?: number;
  delay?: number;
};

/**
 * Gentle, continuous floating motion for decorative UI accents.
 * Idle under reduced-motion.
 */
export function Float({
  children,
  className,
  amplitude = 8,
  duration = 6,
  delay = 0,
}: FloatProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      animate={{ y: [-amplitude, amplitude, -amplitude] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
