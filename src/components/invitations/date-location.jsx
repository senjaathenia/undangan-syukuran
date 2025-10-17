"use client";

import { motion } from "framer-motion";
import { AnimatedClouds } from "./animated-clouds";
import { AnimatedFlowers } from "./animated-flowers";
import { AnimatedSparkles } from "./animated-sparkles";
import { CalendarIcon, ClockIcon, LocationIcon } from "./svg-icons";

export function DateLocationSection() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-b from-[#e8f5e9] via-[#f0f8fa] to-[#d8f3dc] flex flex-col items-center justify-center p-8 relative overflow-hidden"
    >
      <AnimatedClouds />
      <AnimatedFlowers />
      <AnimatedSparkles />

      <motion.div
        className="relative z-10 text-center max-w-sm space-y-8"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Calendar item with morphing animation */}
          <motion.div
            className="flex items-center justify-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#d8f3dc] to-[#c8e6c9] backdrop-blur-sm border border-[#b7e4c7]"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(45, 106, 79, 0.2)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <CalendarIcon />
            <div className="text-left">
              <p className="text-[#2d6a4f] text-sm uppercase tracking-widest">
                Hari & Tanggal
              </p>
              <p className="font-serif text-2xl font-bold text-[#1b4332]">
                Sabtu, 13 April 2025
              </p>
            </div>
          </motion.div>

          {/* Clock item with rotating animation */}
          <motion.div
            className="flex items-center justify-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#c8e6c9] to-[#d8f3dc] backdrop-blur-sm border border-[#b7e4c7]"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(45, 106, 79, 0.2)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <ClockIcon />
            <div className="text-left">
              <p className="text-[#2d6a4f] text-sm uppercase tracking-widest">
                Waktu
              </p>
              <p className="font-serif text-2xl font-bold text-[#1b4332]">
                14:00 - 17:00 WIB
              </p>
            </div>
          </motion.div>

          {/* Location item with floating animation */}
          <motion.div
            className="flex items-center justify-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#d8f3dc] to-[#c8e6c9] backdrop-blur-sm border border-[#b7e4c7]"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(45, 106, 79, 0.2)",
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <LocationIcon />
            <div className="text-left">
              <p className="text-[#2d6a4f] text-sm uppercase tracking-widest">
                Lokasi
              </p>
              <p className="font-serif text-lg font-bold text-[#1b4332]">
                Gedung Serbaguna Indah
              </p>
              <p className="text-[#2d6a4f] text-xs">
                Jl. Merdeka No. 123, Jakarta
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Maps button with wave animation */}
        <motion.a
          href="https://maps.google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 bg-gradient-to-r from-[#2d6a4f] to-[#52b788] text-white rounded-full text-sm font-semibold relative overflow-hidden"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0"
            animate={{ x: [-100, 100] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          />
          <span className="relative">Buka Maps</span>
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
