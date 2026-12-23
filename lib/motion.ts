export const MOTION_EASE = {
  enter: [0.22, 1, 0.36, 1] as const,
  exit: [0.4, 0, 1, 1] as const,
};

export const MOTION_DURATION = {
  immediate: 0.14,
  micro: 0.22,
  component: 0.34,
  editorial: 0.62,
  hero: 0.85,
  mediaSettle: 0.95,
} as const;

export const MOTION_STAGGER = {
  tight: 0.055,
  editorial: 0.08,
} as const;

export const MOTION_TRAVEL = {
  subtle: 12,
  editorial: 20,
  heroLine: 28,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;
