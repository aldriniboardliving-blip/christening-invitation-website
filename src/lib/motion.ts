import type { Transition } from "motion/react";

/** Signature easing used across the site: quick start, gentle settle. */
export const silk = [0.22, 1, 0.36, 1] as const;

export const silkTransition = (duration = 0.8, delay = 0): Transition => ({
  duration,
  delay,
  ease: silk,
});
