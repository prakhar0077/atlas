/**
 * Shared motion tokens for Atlas readers and visual book decks.
 * Keeps transitions unified, tactile, and battery-friendly.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 320,
  damping: 32,
} as const;

export const SPRING_SOFT = {
  type: "spring",
  stiffness: 260,
  damping: 30,
} as const;
