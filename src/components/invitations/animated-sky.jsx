"use client";

import { motion } from "framer-motion";
import { AnimatedClouds } from "./animated-clouds";
import { AnimatedPetals } from "./animated-petals";
import { AnimatedLeaves } from "./animated-leaves";
import { AnimatedSparkles } from "./animated-sparkles";

export function AnimatedSky() {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-blue-100 via-blue-50 to-[#fff5f0] overflow-hidden">
      <AnimatedClouds />

      {/* Sun rays */}
      <motion.div
        className="absolute top-12 right-20 w-32 h-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={`ray-${i}`}
            className="absolute w-1 h-12 bg-gradient-to-b from-yellow-200 to-transparent origin-bottom"
            style={{
              left: "50%",
              top: "50%",
              transform: `translateX(-50%) translateY(-50%) rotate(${
                i * 60
              }deg)`,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              scaleY: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.1,
            }}
          />
        ))}
      </motion.div>

      <AnimatedPetals />
      <AnimatedLeaves />
      <AnimatedSparkles />
    </div>
  );
}
