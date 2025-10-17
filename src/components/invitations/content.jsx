"use client";

import { motion } from "framer-motion";
import {
  containerVariants,
  itemVariants,
  glowVariants,
  bounceVariants,
} from "@/lib/animations";
import { AnimatedSky } from "./animated-sky";
import { AnimatedBuilding } from "./animated-building";

export function ContentSection() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-b from-[#fff5f0] via-[#ffe8e0] to-[#ffd9cc] overflow-y-auto"
    >
      {/* SECTION 1: Ayat & Salam */}
      <motion.div
        className="min-h-screen flex flex-col items-center justify-center p-8 space-y-8 relative"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Floating decorations */}
        <motion.div
          className="absolute top-10 right-8 text-5xl"
          animate={{
            y: [0, -15, 0],
            rotate: [0, 20, 0],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        >
          🎊
        </motion.div>

        <motion.div
          className="absolute bottom-20 left-8 text-5xl"
          animate={{
            y: [0, 15, 0],
            rotate: [0, -20, 0],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            delay: 0.3,
          }}
        >
          🎉
        </motion.div>

        <motion.div
          className="text-5xl"
          animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
        >
          ✿
        </motion.div>

        {/* Quranic verse */}
        <motion.div variants={itemVariants} className="text-center space-y-4">
          <p className="text-[#d4756b] font-serif text-2xl italic">
            "Wa min ayatihi an khalaqa lakum min anfusikum azwajan litaskunu
            ilaiha wa ja'ala bainakum mawaddatan wa rahmah"
          </p>
          <p className="text-[#a85a52] text-sm">(Ar-Rum: 21)</p>
        </motion.div>

        {/* Translation box */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-2 bg-white/60 p-6 rounded-lg backdrop-blur-sm"
          animate={{
            boxShadow: [
              "0 0 20px rgba(212, 117, 107, 0.1)",
              "0 0 30px rgba(212, 117, 107, 0.3)",
              "0 0 20px rgba(212, 117, 107, 0.1)",
            ],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
        >
          <p className="text-[#a85a52] text-sm leading-relaxed">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah bahwa Dia menciptakan
            untuk kamu istri-istri dari jenis kamu sendiri, supaya kamu
            cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antara
            kamu rasa kasih sayang dan belas kasihan."
          </p>
        </motion.div>

        {/* Bride and groom names */}
        <motion.div
          variants={itemVariants}
          className="text-center space-y-6 mt-8"
        >
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            <p className="text-[#a85a52] text-xs uppercase tracking-widest mb-2 font-semibold">
              Mempelai Pria
            </p>
            <p className="font-serif text-3xl text-[#d4756b]">Dimas Dawud</p>
            <p className="text-[#a85a52] text-sm mt-2">
              Putra dari Bapak & Ibu
            </p>
          </motion.div>

          <motion.div
            className="text-2xl text-[#f4a9a0]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          >
            &
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.2,
            }}
          >
            <p className="text-[#a85a52] text-xs uppercase tracking-widest mb-2 font-semibold">
              Mempelai Wanita
            </p>
            <p className="font-serif text-3xl text-[#d4756b]">Marinka Kirana</p>
            <p className="text-[#a85a52] text-sm mt-2">
              Putri dari Bapak & Ibu
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="text-5xl mt-8"
          animate={{ rotate: [0, -360], scale: [1, 1.1, 1] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            delay: 0.5,
          }}
        >
          ✿
        </motion.div>
      </motion.div>

      {/* SECTION 2: Tanggal & Lokasi dengan animasi detail */}
      <motion.div
        className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <AnimatedSky />

        <motion.div className="relative z-10 mb-8" variants={itemVariants}>
          <AnimatedBuilding />
        </motion.div>

        {/* Elegant glowing text */}
        <motion.div
          className="relative z-10 text-center space-y-4"
          variants={containerVariants}
        >
          <motion.h2
            variants={itemVariants}
            className="font-serif text-4xl font-bold text-[#d4756b]"
            animate={glowVariants.animate}
            transition={glowVariants.transition}
          >
            Syukuran Pernikahan
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-serif text-2xl text-[#a85a52]"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            Sabtu, 13 Oktober 2025
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="space-y-2 bg-white/70 p-6 rounded-lg backdrop-blur-sm"
            animate={{
              boxShadow: [
                "0 0 30px rgba(212, 117, 107, 0.2)",
                "0 0 50px rgba(212, 117, 107, 0.4)",
                "0 0 30px rgba(212, 117, 107, 0.2)",
              ],
            }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            <p className="text-[#a85a52] font-semibold">09.00 - 17.00 WIB</p>
            <p className="text-[#a85a52]">Ayana Mid Plaza Jakarta</p>
            <p className="text-[#a85a52] text-sm">
              Jl. Jenderal Sudirman No. 2, Jakarta
            </p>
          </motion.div>

          {/* Map button dengan bounce */}
          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-[#d4756b] to-[#c97070] text-white rounded-full text-sm font-semibold shadow-lg"
            animate={bounceVariants.animate}
            transition={bounceVariants.transition}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 10px 25px rgba(212, 117, 107, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            📍 Lihat Lokasi
          </motion.a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
