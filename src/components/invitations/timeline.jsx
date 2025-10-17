"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { containerVariants, itemVariants } from "@/lib/animations";
import { BirdIcon } from "./svg-icons";

export function TimelineSection({ onBack }) {
  const events = [
    {
      title: "Syukuran Pagi",
      date: "Minggu, 13 April 2025",
      time: "09.00 - 12.00",
      location: "Rumah Keluarga Besar",
    },
    {
      title: "Syukuran Sore",
      date: "Minggu, 13 April 2025",
      time: "16.00 - Selesai",
      location: "Ayana Mid Plaza Jakarta",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center p-8 space-y-8 relative bg-gradient-to-b from-[#fff5f0] via-[#ffe8e0] to-[#ffd9cc]"
    >
      <motion.div
        className="absolute top-10 right-8"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 15, 0],
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      >
        <BirdIcon />
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-8"
        animate={{
          y: [0, 20, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          delay: 0.5,
        }}
      >
        <BirdIcon />
      </motion.div>

      <motion.h2
        className="font-serif text-3xl text-[#d4756b] text-center relative z-10"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        Acara Syukuran
      </motion.h2>

      {/* Timeline */}
      <motion.div
        className="space-y-12 w-full max-w-xs relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {events.map((event, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex gap-6"
          >
            <div className="flex flex-col items-center">
              {/* Timeline dot dengan advanced ripple effect */}
              <motion.div
                className="relative w-5 h-5"
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: index * 0.3,
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#d4756b] to-[#c97070] rounded-full border-4 border-[#fff5f0] shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(212, 117, 107, 0.7)",
                      "0 0 0 15px rgba(212, 117, 107, 0)",
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: index * 0.3,
                  }}
                />
              </motion.div>

              {/* Timeline line dengan wave animation */}
              {index < events.length - 1 && (
                <motion.div
                  className="w-1.5 h-24 relative"
                  animate={{ scaleY: [0, 1] }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.3 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-[#f4a9a0] to-[#ffe8e0]"
                    animate={{
                      backgroundPosition: ["0% 0%", "0% 100%"],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  />
                </motion.div>
              )}
            </div>

            {/* Event details dengan slide animation */}
            <motion.div
              className="pt-1 pb-12 p-4 rounded-xl bg-gradient-to-br from-[#fff5f0] to-[#ffe8e0] flex-1"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px rgba(212, 117, 107, 0.15)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.p
                className="font-serif text-xl text-[#d4756b] mb-2"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: index * 0.2,
                }}
              >
                {event.title}
              </motion.p>
              <p className="text-[#a85a52] text-sm mb-3">{event.date}</p>
              <p className="text-[#a85a52] text-sm font-semibold mb-2">
                {event.time}
              </p>
              <p className="text-[#a85a52] text-sm">{event.location}</p>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Back button */}
      <motion.div variants={itemVariants} className="mt-12 relative z-10">
        <Button
          onClick={onBack}
          className="px-6 py-2 border-2 border-[#d4756b] text-[#d4756b] rounded-full text-sm font-semibold hover:bg-[#d4756b] hover:text-white transition-colors duration-300 bg-transparent relative overflow-hidden"
          whileHover={{
            scale: 1.08,
            boxShadow: "0 5px 15px rgba(212, 117, 107, 0.3)",
          }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4756b] to-transparent opacity-0"
            animate={{ x: [-100, 100] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          />
          <span className="relative">Kembali</span>
        </Button>
      </motion.div>
    </motion.div>
  );
}
