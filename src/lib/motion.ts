import type { Transition } from "framer-motion";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const reveal: Transition = { duration: 1.1, ease: easeOutExpo };

export const stagger = (index: number, step = 0.06, base = 0): Transition => ({
  ...reveal,
  delay: base + index * step,
});
