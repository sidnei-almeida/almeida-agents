"use client";

import { useReducedMotion } from "framer-motion";
import type { Transition, ViewportOptions } from "framer-motion";

/** Easing premium — suave, sem bounce */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";

export const MOTION_DURATION = {
  /** 250–400ms — elementos pequenos, hovers, ícones */
  xs: 0.25,
  sm: 0.35,
  /** 500–700ms — seções e blocos */
  md: 0.5,
  section: 0.6,
  lg: 0.65,
} as const;

export const MOTION_OFFSET = {
  sm: 8,
  md: 12,
  lg: 14,
} as const;

/** 60–100ms entre itens em stagger */
export const STAGGER_STEP = 0.08;

export const VIEWPORT_DEFAULT: ViewportOptions = {
  once: true,
  margin: "-48px",
};

export function motionTransition(
  reduced: boolean | null,
  opts?: { duration?: number; delay?: number }
): Transition {
  if (reduced) return { duration: 0 };
  return {
    duration: opts?.duration ?? MOTION_DURATION.md,
    delay: opts?.delay ?? 0,
    ease: MOTION_EASE,
  };
}

export function fadeUpHidden(reduced: boolean | null, y: number = MOTION_OFFSET.md) {
  return reduced ? { opacity: 1, y: 0 } : { opacity: 0, y };
}

export function fadeUpVisible(reduced: boolean | null) {
  return { opacity: 1, y: 0 };
}

export function fadeInHidden(reduced: boolean | null) {
  return reduced ? { opacity: 1 } : { opacity: 0 };
}

export function imageHidden(reduced: boolean | null) {
  return reduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 };
}

export function imageVisible(reduced: boolean | null) {
  return { opacity: 1, scale: 1 };
}

export function staggerDelay(index: number, reduced: boolean | null) {
  return reduced ? 0 : index * STAGGER_STEP;
}

export const FAQ_ACCORDION_TRANSITION = {
  duration: MOTION_DURATION.xs,
  ease: MOTION_EASE,
} as const satisfies Transition;

export function faqAccordionTransition(reduced: boolean | null): Transition {
  if (reduced) return { duration: 0 };
  return FAQ_ACCORDION_TRANSITION;
}

export function chartBarTransition(
  reduced: boolean | null,
  delay = 0
): Transition {
  return motionTransition(reduced, { duration: 0.55, delay });
}

/** Sequência do hero: badge → H1 → subtítulo → botões → microcopy */
export const HERO_SEQUENCE = {
  badge: { delay: 0, duration: MOTION_DURATION.sm, y: MOTION_OFFSET.md },
  title: { delay: 0.08, duration: MOTION_DURATION.lg, y: MOTION_OFFSET.lg },
  subtitle: { delay: 0.16, duration: MOTION_DURATION.lg, y: MOTION_OFFSET.md },
  actions: { delay: 0.24, duration: MOTION_DURATION.lg, y: MOTION_OFFSET.md },
  microcopy: { delay: 0.32, duration: MOTION_DURATION.sm, y: 0 },
  scrollHint: { delay: 0.48, duration: MOTION_DURATION.section, y: 0 },
} as const;

export type HeroSequenceStep = keyof typeof HERO_SEQUENCE;

export function heroEnterProps(
  reduced: boolean | null,
  step: HeroSequenceStep
) {
  const s = HERO_SEQUENCE[step];
  const isFadeOnly = s.y === 0 && step !== "title";

  return {
    initial: isFadeOnly
      ? fadeInHidden(reduced)
      : fadeUpHidden(reduced, s.y),
    animate: isFadeOnly ? { opacity: 1 } : fadeUpVisible(reduced),
    transition: motionTransition(reduced, {
      duration: s.duration,
      delay: s.delay,
    }),
  };
}

export function useMotionPrefs() {
  const reduced = useReducedMotion();

  return {
    reduced: !!reduced,
    viewport: VIEWPORT_DEFAULT,
    transition: (opts?: { duration?: number; delay?: number }) =>
      motionTransition(reduced, opts),
    section: {
      initial: fadeUpHidden(reduced, MOTION_OFFSET.md),
      whileInView: fadeUpVisible(reduced),
      transition: motionTransition(reduced, {
        duration: MOTION_DURATION.section,
      }),
    },
    sectionChild: (delay = 0) => ({
      initial: fadeUpHidden(reduced, MOTION_OFFSET.md),
      whileInView: fadeUpVisible(reduced),
      transition: motionTransition(reduced, {
        duration: MOTION_DURATION.md,
        delay,
      }),
    }),
    card: (index: number) => ({
      initial: fadeUpHidden(reduced, MOTION_OFFSET.md),
      whileInView: fadeUpVisible(reduced),
      transition: motionTransition(reduced, {
        duration: MOTION_DURATION.sm,
        delay: staggerDelay(index, reduced),
      }),
    }),
    image: (delay = STAGGER_STEP) => ({
      initial: imageHidden(reduced),
      whileInView: imageVisible(reduced),
      transition: motionTransition(reduced, {
        duration: MOTION_DURATION.lg,
        delay: reduced ? 0 : delay,
      }),
    }),
    slideX: (index: number, from = 16) => ({
      initial: reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: from },
      whileInView: { opacity: 1, x: 0 },
      transition: motionTransition(reduced, {
        duration: MOTION_DURATION.md,
        delay: staggerDelay(index, reduced),
      }),
    }),
  };
}
