import type { Variants } from 'framer-motion';

// Check for reduced motion preference
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const duration = prefersReducedMotion ? 0 : undefined;

export const pageVariants: Variants = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: duration ?? 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    y: prefersReducedMotion ? 0 : -8,
    transition: { duration: duration ?? 0.25, ease: [0.4, 0, 1, 1] },
  },
};

export const cardContainerVariants: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: prefersReducedMotion ? 0 : 0.06 },
  },
};

export const cardVariants: Variants = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: duration ?? 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const modalOverlayVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: duration ?? 0.2 } },
  exit: { opacity: 0, transition: { duration: duration ?? 0.15 } },
};

export const modalVariants: Variants = {
  initial: { opacity: 0, scale: prefersReducedMotion ? 1 : 0.96, y: prefersReducedMotion ? 0 : 12 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: duration ?? 0.3,
      type: 'spring',
      stiffness: 300,
      damping: 28,
    },
  },
  exit: {
    opacity: 0,
    scale: prefersReducedMotion ? 1 : 0.97,
    y: prefersReducedMotion ? 0 : 8,
    transition: { duration: duration ?? 0.2, ease: [0.4, 0, 1, 1] },
  },
};

export const messageVariants: Variants = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: duration ?? 0.25, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const tabContentVariants: Variants = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 6 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: duration ?? 0.3, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: { opacity: 0, transition: { duration: duration ?? 0.15 } },
};

export const hoverCardTransition = {
  duration: 0.2,
  ease: [0.25, 0.1, 0.25, 1],
};

export const springTransition = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 30,
};
