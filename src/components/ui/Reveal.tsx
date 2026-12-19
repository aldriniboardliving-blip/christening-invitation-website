"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { silk } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

/** Gently lifts content into view as it enters the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  duration = 0.85,
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={className}
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y, filter: "blur(6px)" }
      }
      whileInView={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once, amount }}
      transition={{
        duration: reducedMotion ? 0.25 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: silk,
      }}
    >
      {children}
    </motion.div>
  );
}
