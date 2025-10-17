"use client";

import { motion } from "framer-motion";

export function AnimatedClouds() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Cloud 1 */}
      <motion.svg
        className="absolute top-12 left-0 w-32 h-16 opacity-70"
        viewBox="0 0 100 50"
        initial={{ x: -100 }}
        animate={{ x: 500 }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        <path
          d="M 20 30 Q 15 15 30 15 Q 40 5 50 15 Q 60 10 70 20 Q 75 15 80 25 Q 85 20 90 30 Z"
          fill="rgba(255, 255, 255, 0.6)"
        />
      </motion.svg>

      {/* Cloud 2 */}
      <motion.svg
        className="absolute top-32 right-0 w-40 h-20 opacity-60"
        viewBox="0 0 100 50"
        initial={{ x: 500 }}
        animate={{ x: -100 }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          delay: 2,
        }}
      >
        <path
          d="M 15 35 Q 10 20 25 18 Q 35 8 48 18 Q 58 12 68 22 Q 75 18 85 28 Q 88 25 95 35 Z"
          fill="rgba(255, 255, 255, 0.5)"
        />
      </motion.svg>

      {/* Cloud 3 */}
      <motion.svg
        className="absolute top-48 left-10 w-36 h-18 opacity-50"
        viewBox="0 0 100 50"
        initial={{ x: -100 }}
        animate={{ x: 500 }}
        transition={{
          duration: 35,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
          delay: 5,
        }}
      >
        <path
          d="M 25 32 Q 20 22 32 20 Q 42 12 55 20 Q 65 15 75 25 Q 80 22 88 32 Z"
          fill="rgba(255, 255, 255, 0.4)"
        />
      </motion.svg>
    </div>
  );
}
