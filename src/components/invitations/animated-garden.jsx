"use client";

import { motion } from "framer-motion";

export function AnimatedGarden() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Flowers */}
      <motion.div
        className="absolute bottom-20 left-10 text-6xl"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        🌸
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-12 text-5xl"
        animate={{
          y: [0, -15, 0],
          rotate: [0, -8, 8, 0],
        }}
        transition={{
          duration: 5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        🌼
      </motion.div>

      <motion.div
        className="absolute top-20 left-1/4 text-4xl"
        animate={{
          y: [0, -25, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        🌺
      </motion.div>

      {/* Animated Birds */}
      <motion.div
        className="absolute top-10 right-20 text-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        🕊️
      </motion.div>

      <motion.div
        className="absolute top-32 left-1/3 text-2xl"
        animate={{
          x: [-30, 30, -30],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 7,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
          delay: 1.5,
        }}
      >
        🦋
      </motion.div>

      {/* Animated Clouds */}
      <motion.div
        className="absolute top-5 left-5 text-4xl opacity-70"
        animate={{
          x: [0, 50, 0],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        ☁️
      </motion.div>

      <motion.div
        className="absolute top-40 right-10 text-3xl opacity-60"
        animate={{
          x: [0, -40, 0],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          delay: 1,
        }}
      >
        ☁️
      </motion.div>
    </div>
  );
}
