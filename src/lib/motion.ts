import type { Transition, Variants } from 'framer-motion';

/**
 * Emil Kowalski-inspired motion curves and spring physics.
 * High stiffness with controlled damping for crisp, immediate, tactile feedback.
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 32,
  mass: 0.8,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
  mass: 0.9,
};

export const SPRING_LAYOUT: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 38,
  mass: 0.7,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18,
} as const;

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: EASE_OUT_EXPO,
    },
  }),
};

export const staggerContainerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};
