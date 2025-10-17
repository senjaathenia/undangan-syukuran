"use client";

import { motion } from "framer-motion";

export function AnimatedSparkles() {
  const sparkles = Array.from({ length: 25 }, (_, i) => i);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparkles.map((i) => (
        <motion.svg
          key={`sparkle-${i}`}
          className="absolute w-4 h-4"
          viewBox="0 0 24 24"
          initial={{
            x: Math.random() * 400 - 200,
            y: Math.random() * 300,
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 1.5,
            repeat: Number.POSITIVE_INFINITY,
            delay: Math.random() * 2.5,
          }}
        >
          {/* Star sparkle */}
          <path
            d="M12 2L15 10H23L17 15L19 23L12 18L5 23L7 15L1 10H9L12 2Z"
            fill="#f5d5d0"
            opacity="0.9"
          />
        </motion.svg>
      ))}
    </div>
  );
}
