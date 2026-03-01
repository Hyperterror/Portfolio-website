"use client";

import { motion } from "framer-motion";

interface SketchbookCoverProps {
  onOpen: () => void;
}

export function SketchbookCover({ onOpen }: SketchbookCoverProps) {
  return (
    <motion.div
      className="flex min-h-screen items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.button
        onClick={onOpen}
        className="relative flex flex-col items-center justify-center gap-6 rounded-lg px-8 py-12 shadow-2xl cursor-pointer
                   sm:px-16 sm:py-16 md:px-24 md:py-20 max-w-xl w-full"
        style={{
          background:
            "linear-gradient(145deg, #2a2520 0%, #3d352e 40%, #2a2520 100%)",
          border: "3px solid #4a3f35",
        }}
        whileHover={{ scale: 1.02, rotateZ: -0.5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Cover texture */}
        <div
          className="pointer-events-none absolute inset-0 rounded-lg opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(255,255,255,0.02) 0%, transparent 50%)`,
          }}
        />

        {/* Spine detail */}
        <div
          className="absolute top-0 left-0 h-full w-8 rounded-l-lg"
          style={{
            background:
              "linear-gradient(90deg, #1a1510 0%, #2a2520 60%, transparent 100%)",
          }}
        />

        {/* Spiral binding holes */}
        <div className="absolute top-0 left-6 flex h-full flex-col justify-evenly">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-3 w-3 rounded-full border border-gray-600"
              style={{ background: "#1a1510" }}
            />
          ))}
        </div>

        {/* Cover doodles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
          {/* Brackets { } */}
          <span className="absolute top-6 right-8 font-mono text-2xl text-amber-700/40 select-none">
            {"{ }"}
          </span>

          {/* Blockchain hexagon */}
          <svg
            className="absolute bottom-12 left-14 opacity-30"
            width="36"
            height="36"
            viewBox="0 0 36 36"
          >
            <polygon
              points="18,2 32,10 32,26 18,34 4,26 4,10"
              fill="none"
              stroke="#d4a04a"
              strokeWidth="1.5"
            />
            <text
              x="18"
              y="21"
              textAnchor="middle"
              fill="#d4a04a"
              fontSize="8"
              fontFamily="monospace"
            >
              BC
            </text>
          </svg>

          {/* Shield icon */}
          <svg
            className="absolute right-14 bottom-16 opacity-30"
            width="28"
            height="32"
            viewBox="0 0 28 32"
          >
            <path
              d="M14 2 L26 8 L26 18 C26 25 14 30 14 30 C14 30 2 25 2 18 L2 8 Z"
              fill="none"
              stroke="#6b9e6b"
              strokeWidth="1.5"
            />
            <path
              d="M10 16 L13 19 L19 13"
              stroke="#6b9e6b"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>

          {/* Game controller mini */}
          <svg
            className="absolute top-10 left-16 opacity-30"
            width="32"
            height="22"
            viewBox="0 0 32 22"
          >
            <path
              d="M4 10 C4 4 8 2 16 2 C24 2 28 4 28 10 C28 16 24 20 20 20 L18 16 L14 16 L12 20 C8 20 4 16 4 10Z"
              fill="none"
              stroke="#8b7355"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Title */}
        <motion.h1
          className="relative z-10 text-center font-sans text-4xl font-bold tracking-tight sm:text-5xl"
          style={{ color: "#e8c36a" }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {"Ishit's Workspace"}
        </motion.h1>

        <motion.p
          className="relative z-10 max-w-sm text-center font-serif text-base sm:text-lg"
          style={{ color: "#a89070" }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Tech student &middot; Artist &middot; Gamer &middot; Security & AI
          builder
        </motion.p>

        {/* Scroll to open cue */}
        <motion.div
          className="relative z-10 mt-8 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <span
            className="font-serif text-sm tracking-widest uppercase"
            style={{ color: "#7a6a5a" }}
          >
            Click to open
          </span>
          <svg
            className="animate-pulse-arrow"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M10 4 L10 14 M6 10 L10 14 L14 10"
              stroke="#7a6a5a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
