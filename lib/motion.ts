import type { Transition, Variants } from "motion/react";

/**
 * Shared easing. Long tail, fast start — reads as "expensive" motion and is the
 * signature of most editorial marketing sites.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const baseTransition: Transition = {
  duration: 0.9,
  ease: EASE_OUT_EXPO,
};

/** Fade + rise. The default entrance for any block of content. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

/** Same as riseIn but subtler — for elements already near the fold. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { ...baseTransition, duration: 1.1 } },
};

/** Parent wrapper that releases children one after another. */
export const stagger = (delayChildren = 0, staggerChildren = 0.09): Variants => ({
  hidden: {},
  visible: {
    transition: { delayChildren, staggerChildren },
  },
});

/** Scale-down reveal used for media cards, so images settle rather than pop. */
export const mediaReveal: Variants = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: EASE_OUT_EXPO },
  },
};

/** Viewport config shared by every scroll-triggered section. */
export const viewportOnce = { once: true, amount: 0.25 } as const;
