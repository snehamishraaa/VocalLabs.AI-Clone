import type { TargetAndTransition, Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

export const gentleFloat: TargetAndTransition = {
  y: [0, -8, 0],
  transition: {
    duration: 6,
    ease: "easeInOut",
    repeat: Infinity,
  },
};
