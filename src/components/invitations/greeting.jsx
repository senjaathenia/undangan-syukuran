"use client";

import { motion } from "framer-motion";
import { AnimatedFlowers } from "./animated-flowers";
import { AnimatedPetals } from "./animated-petals";

export function GreetingSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-[#e3f2fd] via-[#bbdefb] to-[#c8e6c9] flex flex-col items-center justify-center p-8 relative overflow-hidden"
    >
      <AnimatedPetals />
      <AnimatedFlowers />

      <div className="absolute inset-0 pointer-events-none">
        <motion.svg
          className="absolute top-10 left-10 w-32 h-16 opacity-70"
          viewBox="0 0 100 50"
          animate={{
            x: [0, 50, 0],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <path
            d="M 20 30 Q 15 20 25 15 Q 30 10 40 15 Q 45 10 55 15 Q 60 12 65 20 Q 70 15 75 25 Q 70 35 60 38 Q 50 40 40 38 Q 30 40 20 35 Z"
            fill="#ffffff"
            opacity="0.8"
          />
        </motion.svg>

        <motion.svg
          className="absolute top-32 right-20 w-40 h-20 opacity-60"
          viewBox="0 0 120 60"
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
          <path
            d="M 30 35 Q 25 25 35 18 Q 40 12 50 18 Q 55 10 65 15 Q 70 8 80 15 Q 85 10 95 20 Q 100 12 110 25 Q 105 40 90 45 Q 75 48 60 45 Q 45 48 30 42 Z"
            fill="#ffffff"
            opacity="0.7"
          />
        </motion.svg>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-[#7cb342] to-transparent"
            style={{ width: "70%", left: "15%", top: `${20 + i * 15}%` }}
            animate={{
              scaleX: [0, 1, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 2.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      <motion.div
        className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-[#7cb342] opacity-30"
        animate={{
          rotate: [0, 5, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.div
        className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-[#7cb342] opacity-30"
        animate={{
          rotate: [0, -5, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          delay: 0.5,
        }}
      />

      <motion.div
        className="relative z-10 text-center max-w-sm space-y-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div className="flex items-center justify-center gap-3">
          <motion.div
            className="h-1 w-8 bg-gradient-to-r from-[#7cb342] to-[#558b2f] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          <motion.div
            className="w-2 h-2 rounded-full bg-[#7cb342]"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.6,
            }}
          />
          <motion.div
            className="h-1 w-8 bg-gradient-to-l from-[#7cb342] to-[#558b2f] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
        </motion.div>

        <motion.p
          className="font-serif text-[#558b2f] text-lg leading-relaxed drop-shadow-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Dengan memanjatkan puji syukur ke hadirat Allah SWT, kami bermaksud
          mengundang Anda untuk merayakan momen istimewa ini bersama kami di
          tengah keindahan taman.
        </motion.p>

        <motion.p
          className="font-serif text-[#7cb342] text-base italic drop-shadow-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: 1,
            y: 0,
            // tambahkan animasi glow/pulse di animate yang sama
            scale: [1, 1.08, 1],
            textShadow: [
              "0 0 0px rgba(124, 179, 66, 0)",
              "0 0 15px rgba(124, 179, 66, 0.4)",
              "0 0 0px rgba(124, 179, 66, 0)",
            ],
          }}
          transition={{
            // bisa beda konfigurasi per properti
            opacity: { duration: 0.8, delay: 0.8 },
            y: { duration: 0.8, delay: 0.8 },
            scale: { duration: 2.5, repeat: Infinity, delay: 1 },
            textShadow: { duration: 2.5, repeat: Infinity, delay: 1 },
          }}
        >
          "Seperti bunga yang mekar di taman, cinta kami tumbuh dengan indah"
        </motion.p>

        <motion.div className="flex items-center justify-center gap-3">
          <motion.div
            className="h-1 w-8 bg-gradient-to-r from-[#558b2f] to-[#7cb342] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.8, delay: 1 }}
          />
          <motion.div
            className="w-2 h-2 rounded-full bg-[#558b2f]"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: 1.2,
            }}
          />
          <motion.div
            className="h-1 w-8 bg-gradient-to-l from-[#558b2f] to-[#7cb342] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: 32 }}
            transition={{ duration: 0.8, delay: 1 }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
