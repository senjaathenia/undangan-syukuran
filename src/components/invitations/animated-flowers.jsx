"use client";

import { motion } from "framer-motion";

export function AnimatedFlowers() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Flower 1 - Top Left */}
      <motion.svg
        className="absolute top-8 left-4 w-16 h-16"
        viewBox="0 0 100 100"
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      >
        {/* Petals */}
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={`petal-${angle}`}
            cx="50"
            cy="30"
            rx="12"
            ry="20"
            fill="#e8b4a8"
            transform={`rotate(${angle} 50 50)`}
            opacity="0.9"
          />
        ))}
        {/* Center */}
        <circle cx="50" cy="50" r="10" fill="#d4a574" />
      </motion.svg>

      {/* Flower 2 - Bottom Right */}
      <motion.svg
        className="absolute bottom-20 right-4 w-20 h-20"
        viewBox="0 0 100 100"
        animate={{
          y: [0, 10, 0],
          rotate: [0, -5, 5, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          delay: 0.5,
        }}
      >
        {/* Petals */}
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={`petal-${angle}`}
            cx="50"
            cy="30"
            rx="10"
            ry="18"
            fill="#d9a89f"
            transform={`rotate(${angle} 50 50)`}
            opacity="0.85"
          />
        ))}
        {/* Center */}
        <circle cx="50" cy="50" r="8" fill="#c97070" />
      </motion.svg>

      {/* Flower 3 - Top Right */}
      <motion.svg
        className="absolute top-24 right-6 w-14 h-14"
        viewBox="0 0 100 100"
        animate={{
          y: [0, -8, 0],
          x: [0, 5, 0],
        }}
        transition={{ duration: 3.5, repeat: Number.POSITIVE_INFINITY }}
      >
        {/* Petals */}
        {[0, 90, 180, 270].map((angle) => (
          <ellipse
            key={`petal-${angle}`}
            cx="50"
            cy="28"
            rx="11"
            ry="16"
            fill="#f5d5d0"
            transform={`rotate(${angle} 50 50)`}
            opacity="0.8"
          />
        ))}
        {/* Center */}
        <circle cx="50" cy="50" r="9" fill="#e8b4a8" />
      </motion.svg>

      {/* Flower 4 - Bottom Left */}
      <motion.svg
        className="absolute bottom-32 left-6 w-12 h-12"
        viewBox="0 0 100 100"
        animate={{
          y: [0, 8, 0],
          x: [0, -5, 0],
        }}
        transition={{
          duration: 3.5,
          repeat: Number.POSITIVE_INFINITY,
          delay: 0.3,
        }}
      >
        {/* Petals */}
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse
            key={`petal-${angle}`}
            cx="50"
            cy="30"
            rx="9"
            ry="14"
            fill="#d9a89f"
            transform={`rotate(${angle} 50 50)`}
            opacity="0.75"
          />
        ))}
        {/* Center */}
        <circle cx="50" cy="50" r="7" fill="#c97070" />
      </motion.svg>
    </div>
  );
}
