"use client";

import { motion } from "framer-motion";

// JS version (tanpa :number)
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function CoverSection() {
  const rand = mulberry32(123456);

  const ys = [20, 40, 60, 80, 100, 120, 140, 160];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-gradient-to-b from-[#e8f4f8] via-[#f0f8fc] to-[#f5f9fb] flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            "radial-gradient(ellipse at 50% 30%, rgba(74, 144, 201, 0.2) 0%, transparent 60%)",
            "radial-gradient(ellipse at 60% 40%, rgba(155, 126, 189, 0.15) 0%, transparent 60%)",
            "radial-gradient(ellipse at 40% 35%, rgba(74, 144, 201, 0.2) 0%, transparent 60%)",
          ],
        }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY }}
      />

      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-12 left-0 w-32 h-16 bg-white rounded-full opacity-30"
          animate={{ x: ["0%", "100vw"] }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-32 right-0 w-40 h-20 bg-white rounded-full opacity-25"
          animate={{ x: ["100vw", "0%"] }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-48 left-1/4 w-28 h-14 bg-white rounded-full opacity-20"
          animate={{ x: ["0%", "80vw"], y: [0, 30, 0] }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: 4,
          }}
        />
      </div>

      <motion.div /* ... */>
        <svg
          viewBox="0 0 400 240"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Left */}
          <g>
            <path
              d="M 80 0 Q 70 30 75 60 Q 80 90 70 120 Q 75 150 70 180"
              stroke="#9b7ebd"
              strokeWidth="3"
              fill="none"
              opacity="0.6"
            />
            {ys.map((y, i) => {
              const r = 3 + rand() * 2;
              const op = 0.6 + rand() * 0.3;
              return (
                <circle
                  key={`left-${i}`}
                  cx={75 + Math.sin(i) * 5}
                  cy={y}
                  r={r}
                  fill="#9b7ebd"
                  opacity={op}
                />
              );
            })}
          </g>

          {/* Right */}
          <g>
            <path
              d="M 320 0 Q 330 30 325 60 Q 320 90 330 120 Q 325 150 330 180"
              stroke="#9b7ebd"
              strokeWidth="3"
              fill="none"
              opacity="0.6"
            />
            {ys.map((y, i) => {
              const r = 3 + rand() * 2;
              const op = 0.6 + rand() * 0.3;
              return (
                <circle
                  key={`right-${i}`}
                  cx={325 + Math.sin(i) * 5}
                  cy={y}
                  r={r}
                  fill="#9b7ebd"
                  opacity={op}
                />
              );
            })}
          </g>
        </svg>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen w-full max-w-2xl">
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <svg
            viewBox="0 0 300 400"
            className="w-64 h-96 sm:w-80 sm:h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient
                id="archGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f0f8fc" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left column */}
            <rect
              x="30"
              y="80"
              width="20"
              height="280"
              fill="url(#archGradient)"
              stroke="#d4e4f0"
              strokeWidth="1"
              filter="url(#glow)"
            />
            {/* Right column */}
            <rect
              x="250"
              y="80"
              width="20"
              height="280"
              fill="url(#archGradient)"
              stroke="#d4e4f0"
              strokeWidth="1"
              filter="url(#glow)"
            />

            {/* Arch top */}
            <path
              d="M 50 80 Q 150 20 250 80"
              fill="none"
              stroke="#d4e4f0"
              strokeWidth="2"
            />
            <path
              d="M 50 80 Q 150 30 250 80"
              fill="url(#archGradient)"
              opacity="0.5"
            />

            {/* Decorative circles on columns */}
            <circle cx="40" cy="100" r="6" fill="#d4e4f0" opacity="0.6" />
            <circle cx="260" cy="100" r="6" fill="#d4e4f0" opacity="0.6" />
            <circle cx="40" cy="340" r="6" fill="#d4e4f0" opacity="0.6" />
            <circle cx="260" cy="340" r="6" fill="#d4e4f0" opacity="0.6" />

            <path
              d="M 35 85 L 45 75 L 55 85"
              fill="none"
              stroke="#d4e4f0"
              strokeWidth="1.5"
              opacity="0.5"
            />
            <path
              d="M 245 85 L 255 75 L 265 85"
              fill="none"
              stroke="#d4e4f0"
              strokeWidth="1.5"
              opacity="0.5"
            />
          </svg>
        </motion.div>

        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.h2
            className="font-serif text-6xl sm:text-7xl font-bold text-[#1e5a8e] drop-shadow-lg"
            animate={{
              textShadow: [
                "0 0 0px rgba(30, 90, 142, 0)",
                "0 0 20px rgba(30, 90, 142, 0.3)",
                "0 0 0px rgba(30, 90, 142, 0)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          >
            D & K
          </motion.h2>
        </motion.div>

        <motion.div
          className="text-center space-y-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <motion.p
            className="text-sm sm:text-base tracking-widest uppercase font-semibold text-[#1a3a52]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
          >
            Syukuran Pra Pernikahan
          </motion.p>

          <motion.h1
            className="font-serif text-4xl sm:text-5xl font-bold text-[#1a3a52] leading-tight drop-shadow-md"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
          >
            Dimas & Kirana
          </motion.h1>
        </motion.div>

        <motion.div
          className="text-center space-y-4 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <motion.p
            className="text-[#1a3a52] font-serif text-lg drop-shadow-sm"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          >
            Sabtu, 13 April 2025
          </motion.p>
          <motion.p
            className="text-[#1a3a52] font-serif text-lg drop-shadow-sm"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.2,
            }}
          >
            Taman Indah, Jakarta
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-3 pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2 }}
          >
            <motion.div
              className="h-px w-12 bg-gradient-to-r from-transparent to-[#1e5a8e]"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 0.8, delay: 2 }}
            />
            <motion.div
              className="w-2 h-2 rounded-full bg-[#1e5a8e]"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: 2,
              }}
            />
            <motion.div
              className="h-px w-12 bg-gradient-to-l from-transparent to-[#1e5a8e]"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 0.8, delay: 2 }}
            />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1e5a8e"
            strokeWidth="2"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}
