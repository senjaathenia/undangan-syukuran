"use client";

import { motion } from "framer-motion";

export function AnimatedLeaves() {
  const leaves = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {leaves.map((i) => (
        <motion.svg
          key={`leaf-${i}`}
          className="absolute w-5 h-5"
          viewBox="0 0 24 24"
          initial={{
            x: Math.random() * 400 - 200,
            y: -20,
            opacity: 1,
            rotate: 0,
          }}
          animate={{
            y: 500,
            opacity: 0,
            rotate: Math.random() * 360,
            x: Math.random() * 400 - 200,
          }}
          transition={{
            duration: Math.random() * 3 + 3.5,
            ease: "easeIn",
            delay: Math.random() * 2.5,
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          {/* Leaf shape */}
          <path
            d="M12 2C12 2 6 8 6 14C6 18 9 22 12 22C15 22 18 18 18 14C18 8 12 2 12 2Z"
            fill={i % 2 === 0 ? "#c9d4a8" : "#b8c896"}
            opacity="0.7"
          />
          <path d="M12 2V22" stroke="#a8b87a" strokeWidth="0.5" opacity="0.5" />
        </motion.svg>
      ))}
    </div>
  );
}
