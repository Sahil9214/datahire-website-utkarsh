/** Shared Framer Motion presets — premium easing, consistent across the site */

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const transition = {
  smooth: { duration: 0.65, ease: easeOutExpo },
  spring: { type: "spring" as const, stiffness: 260, damping: 24 },
  springSoft: { type: "spring" as const, stiffness: 180, damping: 22 },
  fast: { duration: 0.35, ease: easeOutExpo },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0.1) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const viewportOnce = {
  once: true,
  amount: 0.2 as const,
  margin: "0px 0px -60px 0px",
};
