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
        className="relative flex w-full max-w-xl cursor-pointer flex-col items-center justify-center gap-6 rounded-xl px-8 py-12 shadow-2xl sm:px-16 sm:py-16 md:px-24 md:py-20"
        style={{
          background:
            "linear-gradient(145deg, #5a3a28 0%, #724a32 30%, #5a3a28 60%, #4a2e1e 100%)",
          border: "3px solid #8a6040",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.5), inset 0 2px 0 rgba(255,200,140,0.08), inset 0 -2px 0 rgba(0,0,0,0.2)",
        }}
        whileHover={{ scale: 1.02, rotateZ: -0.5 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Leather texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-20"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 30%, rgba(255,220,160,0.06) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(255,200,120,0.04) 0%, transparent 50%),
              repeating-linear-gradient(0deg, transparent, transparent 8px, rgba(0,0,0,0.03) 8px, rgba(0,0,0,0.03) 9px)
            `,
          }}
        />

        {/* Spine detail */}
        <div
          className="absolute top-0 left-0 h-full w-10 rounded-l-xl"
          style={{
            background:
              "linear-gradient(90deg, #3a2010 0%, #5a3a28 70%, transparent 100%)",
          }}
        />

        {/* Spiral binding holes */}
        <div className="absolute top-0 left-6 flex h-full flex-col justify-evenly">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="relative">
              <div
                className="h-3.5 w-3.5 rounded-full"
                style={{
                  background: "#2a1a0e",
                  border: "1.5px solid #8a7060",
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,0.5)",
                }}
              />
              <div
                className="absolute -left-1 top-1/2 h-0.5 w-5 -translate-y-1/2"
                style={{ background: "#9a8a7a" }}
              />
            </div>
          ))}
        </div>

        {/* Decorative stitching border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-lg"
          style={{
            border: "1.5px dashed rgba(200,160,100,0.2)",
          }}
        />

        {/* Cover doodles with gaming flair */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          {/* Controller icon */}
          <svg
            className="absolute top-5 left-14 opacity-25"
            width="36"
            height="24"
            viewBox="0 0 36 24"
          >
            <path
              d="M5 12 C5 5 10 2 18 2 C26 2 31 5 31 12 C31 19 26 22 22 22 L20 18 L16 18 L14 22 C10 22 5 19 5 12Z"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1.2"
            />
            <line x1="10" y1="10" x2="10" y2="14" stroke="#c8a878" strokeWidth="1" />
            <line x1="8" y1="12" x2="12" y2="12" stroke="#c8a878" strokeWidth="1" />
            <circle cx="24" cy="10" r="1.2" fill="#c8a878" />
            <circle cx="27" cy="12" r="1.2" fill="#c8a878" />
          </svg>

          {/* Star */}
          <svg className="absolute top-7 right-10 opacity-25" width="20" height="20" viewBox="0 0 20 20">
            <polygon points="10,1 12.5,7 19,7.5 14,12 15.5,19 10,15.5 4.5,19 6,12 1,7.5 7.5,7" fill="none" stroke="#e8c060" strokeWidth="1" />
          </svg>

          {/* Mushroom */}
          <svg className="absolute bottom-10 left-14 opacity-20" width="26" height="28" viewBox="0 0 26 28">
            <ellipse cx="13" cy="11" rx="11" ry="9" fill="none" stroke="#c8a878" strokeWidth="1" />
            <circle cx="7" cy="9" r="3" fill="none" stroke="#c8a878" strokeWidth="0.8" />
            <circle cx="17" cy="7" r="2.5" fill="none" stroke="#c8a878" strokeWidth="0.8" />
            <rect x="8" y="18" width="10" height="7" rx="2" fill="none" stroke="#c8a878" strokeWidth="1" />
          </svg>

          {/* Curly brackets */}
          <span className="absolute top-6 right-8 select-none font-mono text-2xl" style={{ color: "rgba(200,160,100,0.25)" }}>
            {"{ }"}
          </span>

          {/* Coin */}
          <svg className="absolute right-14 bottom-12 opacity-25" width="22" height="22" viewBox="0 0 22 22">
            <circle cx="11" cy="11" r="9" fill="none" stroke="#e8c060" strokeWidth="1.2" />
            <text x="11" y="15" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#e8c060">$</text>
          </svg>

          {/* Question block */}
          <svg className="absolute bottom-16 right-24 opacity-20" width="22" height="22" viewBox="0 0 22 22">
            <rect x="1" y="1" width="20" height="20" rx="2" fill="none" stroke="#c8a878" strokeWidth="1" />
            <text x="11" y="16" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#c8a878">?</text>
          </svg>
        </div>

        {/* Title */}
        <motion.h1
          className="relative z-10 text-center font-sans text-4xl font-bold tracking-tight sm:text-5xl"
          style={{
            color: "#f0d080",
            textShadow: "0 2px 8px rgba(0,0,0,0.4)",
          }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {"Ishit's Workspace"}
        </motion.h1>

        <motion.p
          className="relative z-10 max-w-sm text-center font-serif text-base sm:text-lg"
          style={{ color: "#c8a878" }}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Tech student &middot; Artist &middot; Gamer &middot; Security & AI
          builder
        </motion.p>

        {/* Divider line */}
        <div className="relative z-10 my-2 w-32 border-t" style={{ borderColor: "rgba(200,160,100,0.25)" }} />

        {/* Open cue */}
        <motion.div
          className="relative z-10 mt-4 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <span
            className="font-serif text-sm tracking-widest uppercase"
            style={{ color: "#9a8060" }}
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
              stroke="#9a8060"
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
