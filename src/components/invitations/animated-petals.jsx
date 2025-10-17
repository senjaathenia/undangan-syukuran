"use client";

import { motion } from "framer-motion";

export function AnimatedPetals() {
  const petals = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map((i) => (
        <motion.svg
          key={`petal-${i}`}
          className="absolute w-6 h-6"
          viewBox="0 0 24 24"
          initial={{
            x: Math.random() * 400 - 200,
            y: -30,
            opacity: 1,
            rotate: Math.random() * 360,
          }}
          animate={{
            y: 500,
            opacity: 0,
            rotate: Math.random() * 720,
            x: Math.random() * 400 - 200,
          }}
          transition={{
            duration: Math.random() * 4 + 4,
            ease: "easeIn",
            delay: Math.random() * 3,
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          {/* Rose petal */}
          <path
            d="M12 2C12 2 8 6 8 10C8 13.3 10 16 12 16C14 16 16 13.3 16 10C16 6 12 2 12 2Z"
            fill={i % 3 === 0 ? "#f5d5d0" : i % 3 === 1 ? "#e8b4a8" : "#d9a89f"}
            opacity="0.8"
          />
        </motion.svg>
      ))}
    </div>
  );
}
