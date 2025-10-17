"use client";

import { motion } from "framer-motion";

export function AnimatedBuilding() {
  return (
    <motion.div
      className="relative"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* Shadow di bawah building */}
      <motion.div
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-48 h-6 bg-black/10 rounded-full blur-xl"
        animate={{
          scaleX: [1, 1.1, 1],
        }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />

      {/* Building SVG dengan animasi lebih detail */}
      <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none">
        {/* Atap */}
        <motion.polygon
          points="100,40 160,100 40,100"
          fill="#d4756b"
          animate={{
            opacity: [0.8, 1, 0.8],
            filter: [
              "drop-shadow(0 0 0px rgba(212, 117, 107, 0))",
              "drop-shadow(0 0 10px rgba(212, 117, 107, 0.5))",
              "drop-shadow(0 0 0px rgba(212, 117, 107, 0))",
            ],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        />

        {/* Badan gedung */}
        <motion.rect
          x="50"
          y="100"
          width="100"
          height="80"
          fill="#e8a89f"
          animate={{
            opacity: [0.9, 1, 0.9],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        />

        {/* Pintu dengan animasi */}
        <motion.rect
          x="85"
          y="140"
          width="30"
          height="40"
          fill="#a85a52"
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
        />

        {/* Jendela dengan animasi stagger */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <motion.rect
              key={`window-${row}-${col}`}
              x={60 + col * 25}
              y={110 + row * 20}
              width="12"
              height="12"
              fill="#ffd9cc"
              animate={{
                opacity: [0.5, 1, 0.5],
                filter: [
                  "drop-shadow(0 0 0px rgba(255, 217, 204, 0))",
                  "drop-shadow(0 0 5px rgba(255, 217, 204, 0.8))",
                  "drop-shadow(0 0 0px rgba(255, 217, 204, 0))",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: row * 0.15 + col * 0.15,
              }}
            />
          ))
        )}

        {/* Dekorasi bunga di samping dengan animasi */}
        <motion.circle
          cx="35"
          cy="95"
          r="8"
          fill="#f4a9a0"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.circle
          cx="165"
          cy="95"
          r="8"
          fill="#f4a9a0"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: 0.3,
          }}
        />
      </svg>
    </motion.div>
  );
}
