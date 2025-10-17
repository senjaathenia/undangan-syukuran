"use client";

import { motion } from "framer-motion";
import { AnimatedFlowers } from "./animated-flowers";
import { AnimatedSparkles } from "./animated-sparkles";
import { HeartIcon } from "./svg-icons";

export function ClosingSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-b from-[#fef9f6] via-[#faf8f5] to-[#f5f1ed] flex flex-col items-center justify-center p-8 relative overflow-hidden"
    >
      <AnimatedFlowers />
      <AnimatedSparkles />

      <motion.div
        className="absolute top-20 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, 0],
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      >
        <HeartIcon />
      </motion.div>

      <motion.div
        className="relative z-10 text-center max-w-sm space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div
          className="space-y-6 p-6 rounded-2xl bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0] backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.p
            className="font-serif text-[#a85a52] text-lg leading-relaxed"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            Merupakan suatu kehormatan bagi kami jika Anda dapat hadir dan
            merayakan momen bahagia ini bersama kami.
          </motion.p>

          <motion.p
            className="font-serif text-[#c97070] text-sm italic"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.3,
            }}
          >
            Atas kehadiran dan doa Anda, kami ucapkan terima kasih yang
            sebesar-besarnya.
          </motion.p>

          <motion.div
            className="space-y-4 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.p
              className="text-[#a85a52] text-sm"
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              Wassalamu'alaikum Warahmatullahi Wabarakatuh
            </motion.p>

            {/* Decorative elements with stagger animation */}
            <motion.div
              className="flex justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-[#d4756b] to-[#c97070]"
                  animate={{
                    y: [0, -8, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          <motion.p
            className="font-serif text-[#d4756b] text-sm font-semibold pt-4"
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            Dimas & Kirana
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
