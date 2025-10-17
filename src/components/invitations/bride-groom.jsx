"use client";

import { motion } from "framer-motion";
import { AnimatedFlowers } from "./animated-flowers";

export function BrideGroomSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-br from-[#fffde7] via-[#f9fbe7] to-[#c8e6c9] flex flex-col items-center justify-center p-8 relative overflow-hidden"
    >
      <AnimatedFlowers />

      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.svg
            key={i}
            className="absolute w-12 h-12"
            style={{
              left: `${15 + i * 18}%`,
              top: `${10 + (i % 2) * 70}%`,
            }}
            viewBox="0 0 100 100"
            animate={{
              y: [0, -50, 0],
              rotate: [0, 15, 0],
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 5 + i * 0.6,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.4,
            }}
          >
            {i % 2 === 0 ? (
              // Flower SVG
              <g>
                <circle cx="50" cy="50" r="8" fill="#ff69b4" />
                <circle cx="50" cy="30" r="6" fill="#ffb6d9" />
                <circle cx="70" cy="40" r="6" fill="#ffb6d9" />
                <circle cx="70" cy="60" r="6" fill="#ffb6d9" />
                <circle cx="50" cy="70" r="6" fill="#ffb6d9" />
                <circle cx="30" cy="60" r="6" fill="#ffb6d9" />
                <circle cx="30" cy="40" r="6" fill="#ffb6d9" />
              </g>
            ) : (
              // Butterfly SVG
              <g>
                <ellipse cx="40" cy="40" rx="8" ry="12" fill="#9c27b0" />
                <ellipse cx="60" cy="40" rx="8" ry="12" fill="#9c27b0" />
                <ellipse cx="35" cy="60" rx="6" ry="10" fill="#ba68c8" />
                <ellipse cx="65" cy="60" rx="6" ry="10" fill="#ba68c8" />
                <rect x="48" y="35" width="4" height="30" fill="#666" />
              </g>
            )}
          </motion.svg>
        ))}
      </div>

      <motion.div
        className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-[#7cb342] opacity-25"
        animate={{
          rotate: [0, 10, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-[#7cb342] opacity-25"
        animate={{
          rotate: [0, -10, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          delay: 0.5,
        }}
      />

      <motion.div
        className="relative z-10 text-center space-y-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="space-y-4">
          <p className="text-[#558b2f] text-sm uppercase tracking-widest font-semibold">
            Mempelai Pria
          </p>
          <motion.h2
            className="font-serif text-5xl font-bold text-[#33691e] drop-shadow-lg"
            animate={{
              scale: [1, 1.06, 1],
              textShadow: [
                "0 0 0px rgba(51, 105, 30, 0)",
                "0 0 20px rgba(51, 105, 30, 0.3)",
                "0 0 0px rgba(51, 105, 30, 0)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          >
            Dimas Pratama
          </motion.h2>
          <p className="text-[#558b2f] text-sm">
            Putra dari Bapak & Ibu Pratama
          </p>
        </motion.div>

        <motion.div
          className="relative h-16 flex items-center justify-center"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
        >
          <motion.div
            className="absolute w-16 h-16 border-3 border-[#7cb342] rounded-full"
            animate={{
              rotate: 360,
              boxShadow: [
                "0 0 0px rgba(124, 179, 66, 0)",
                "0 0 20px rgba(124, 179, 66, 0.4)",
                "0 0 0px rgba(124, 179, 66, 0)",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          <motion.div
            className="absolute w-10 h-10 border-3 border-[#558b2f] rounded-full"
            animate={{
              rotate: -360,
              boxShadow: [
                "0 0 0px rgba(85, 139, 47, 0)",
                "0 0 15px rgba(85, 139, 47, 0.3)",
                "0 0 0px rgba(85, 139, 47, 0)",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
          <motion.div
            className="w-3 h-3 rounded-full bg-gradient-to-br from-[#7cb342] to-[#558b2f]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          />
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-4">
          <p className="text-[#558b2f] text-sm uppercase tracking-widest font-semibold">
            Mempelai Wanita
          </p>
          <motion.h2
            className="font-serif text-5xl font-bold text-[#33691e] drop-shadow-lg"
            animate={{
              scale: [1, 1.06, 1],
              textShadow: [
                "0 0 0px rgba(51, 105, 30, 0)",
                "0 0 20px rgba(51, 105, 30, 0.3)",
                "0 0 0px rgba(51, 105, 30, 0)",
              ],
            }}
            transition={{
              duration: 2.5,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.3,
            }}
          >
            Kirana Dewi
          </motion.h2>
          <p className="text-[#558b2f] text-sm">Putri dari Bapak & Ibu Dewi</p>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="font-serif text-[#558b2f] text-base italic pt-4 drop-shadow-sm"
          animate={{
            scale: [1, 1.08, 1],
            textShadow: [
              "0 0 0px rgba(85, 139, 47, 0)",
              "0 0 15px rgba(85, 139, 47, 0.4)",
              "0 0 0px rgba(85, 139, 47, 0)",
            ],
          }}
          transition={{
            duration: 2.5,
            repeat: Number.POSITIVE_INFINITY,
            delay: 0.6,
          }}
        >
          "Seperti taman yang indah, cinta kami tumbuh dengan penuh warna"
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
