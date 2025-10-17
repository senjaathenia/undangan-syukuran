// Animation variants untuk reusable di semua komponen
export const pageVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const floatingVariants = {
  animate: {
    y: [0, -20, 0],
    rotate: [0, 5, -5, 0],
    scale: [1, 1.1, 1],
  },
  transition: {
    duration: 4,
    repeat: Number.POSITIVE_INFINITY,
  },
};

export const pulseVariants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.8, 1, 0.8],
  },
  transition: {
    duration: 2,
    repeat: Number.POSITIVE_INFINITY,
  },
};

export const glowVariants = {
  animate: {
    textShadow: [
      "0 0 20px rgba(212, 117, 107, 0.3)",
      "0 0 40px rgba(212, 117, 107, 0.6)",
      "0 0 20px rgba(212, 117, 107, 0.3)",
    ],
    scale: [1, 1.02, 1],
  },
  transition: {
    duration: 3,
    repeat: Number.POSITIVE_INFINITY,
  },
};

export const bounceVariants = {
  animate: {
    y: [0, -5, 0],
  },
  transition: {
    duration: 1.5,
    repeat: Number.POSITIVE_INFINITY,
  },
};

export const rotateVariants = {
  animate: {
    rotate: [0, 360],
  },
  transition: {
    duration: 5,
    repeat: Number.POSITIVE_INFINITY,
    ease: "linear",
  },
};

export const shimmerVariants = {
  animate: {
    backgroundPosition: ["0% 0%", "100% 0%"],
  },
  transition: {
    duration: 3,
    repeat: Number.POSITIVE_INFINITY,
  },
};
