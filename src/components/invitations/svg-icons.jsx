"use client";

import { motion } from "framer-motion";

export function CalendarIcon() {
  return (
    <motion.svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ rotateY: [0, 360] }}
      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      style={{ perspective: "1000px" }}
    >
      <motion.rect
        x="8"
        y="12"
        width="32"
        height="28"
        rx="2"
        stroke="#2d6a4f"
        strokeWidth="2"
        fill="none"
        animate={{ strokeDasharray: [0, 80], strokeDashoffset: [80, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <line x1="16" y1="8" x2="16" y2="16" stroke="#2d6a4f" strokeWidth="2" />
      <line x1="32" y1="8" x2="32" y2="16" stroke="#2d6a4f" strokeWidth="2" />
      <line x1="8" y1="20" x2="40" y2="20" stroke="#2d6a4f" strokeWidth="2" />
      <motion.circle
        cx="20"
        cy="28"
        r="2"
        fill="#2d6a4f"
        animate={{ scale: [1, 1.5, 1] }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.svg>
  );
}

export function ClockIcon() {
  return (
    <motion.svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.circle
        cx="24"
        cy="24"
        r="16"
        stroke="#2d6a4f"
        strokeWidth="2"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{
          duration: 4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
      <motion.line
        x1="24"
        y1="24"
        x2="24"
        y2="14"
        stroke="#2d6a4f"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ rotate: 360 }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{ transformOrigin: "24px 24px" }}
      />
      <motion.line
        x1="24"
        y1="24"
        x2="32"
        y2="24"
        stroke="#52b788"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ rotate: 360 }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{ transformOrigin: "24px 24px" }}
      />
      <circle cx="24" cy="24" r="2" fill="#2d6a4f" />
    </motion.svg>
  );
}

export function LocationIcon() {
  return (
    <motion.svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
    >
      <motion.path
        d="M24 8C18.48 8 14 12.48 14 18C14 26 24 38 24 38C24 38 34 26 34 18C34 12.48 29.52 8 24 8Z"
        stroke="#2d6a4f"
        strokeWidth="2"
        fill="none"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.circle
        cx="24"
        cy="18"
        r="3"
        fill="#2d6a4f"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          delay: 0.3,
        }}
      />
    </motion.svg>
  );
}

export function HeartIcon() {
  return (
    <motion.svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
    >
      <motion.path
        d="M24 40C24 40 8 28 8 18C8 12.48 12.48 8 18 8C21.12 8 24 10 24 10C24 10 26.88 8 30 8C35.52 8 40 12.48 40 18C40 28 24 40 24 40Z"
        stroke="#2d6a4f"
        strokeWidth="2"
        fill="none"
        animate={{ fill: ["none", "rgba(45, 106, 79, 0.1)", "none"] }}
        transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
      />
    </motion.svg>
  );
}

export function BirdIcon() {
  return (
    <motion.svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
    >
      <motion.path
        d="M24 20C20 20 16 22 14 26"
        stroke="#2d6a4f"
        strokeWidth="2"
        fill="none"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      />
      <circle cx="24" cy="20" r="3" fill="#2d6a4f" />
      <motion.path
        d="M20 18L16 14M28 18L32 14"
        stroke="#2d6a4f"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ rotate: [0, 20, 0] }}
        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
        style={{ transformOrigin: "24px 20px" }}
      />
    </motion.svg>
  );
}
