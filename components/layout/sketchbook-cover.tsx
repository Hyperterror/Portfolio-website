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
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <motion.button
        onClick={onOpen}
        className="group relative flex w-full max-w-xl cursor-pointer flex-col items-center justify-center gap-5 rounded-xl px-8 py-12 sm:px-16 sm:py-16 md:px-24 md:py-20"
        style={{
          background:
            "linear-gradient(145deg, #6a4a34 0%, #7a5840 25%, #6a4a34 55%, #5a3c28 100%)",
          border: "2.5px solid rgba(180,140,90,0.35)",
          boxShadow: `
            0 25px 70px rgba(0,0,0,0.5),
            0 0 80px rgba(200,150,60,0.06),
            inset 0 2px 0 rgba(255,220,160,0.08),
            inset 0 -3px 0 rgba(0,0,0,0.15)
          `,
        }}
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 15,
          delay: 0.2
        }}
        whileHover={{
          scale: 1.02,
          y: -5,
          boxShadow:
            "0 35px 90px rgba(0,0,0,0.6), 0 0 120px rgba(220,170,80,0.15), inset 0 2px 0 rgba(255,220,160,0.12), inset 0 -3px 0 rgba(0,0,0,0.15)",
          transition: { type: "spring", stiffness: 300, damping: 20 }
        }}
        whileTap={{ scale: 0.98, y: 0 }}
      >
        {/* Kraft-paper / leather grain overlay */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl opacity-30"
          style={{
            backgroundImage: `
              url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='60' height='60' filter='url(%23n)' opacity='.08'/%3E%3C/svg%3E")
            `,
          }}
        />

        {/* Inner gentle glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(255,200,120,0.06) 0%, transparent 70%)",
          }}
        />

        {/* Spine shadow on left */}
        <div
          className="absolute top-0 left-0 h-full w-10 rounded-l-xl"
          style={{
            background:
              "linear-gradient(90deg, rgba(30,18,8,0.5) 0%, transparent 100%)",
          }}
        />

        {/* Spiral binding */}
        <div className="absolute top-0 left-5 flex h-full flex-col justify-evenly sm:left-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="relative">
              <div
                className="h-3 w-3 rounded-full sm:h-3.5 sm:w-3.5"
                style={{
                  background: "#1a120c",
                  border: "1.5px solid rgba(160,130,90,0.4)",
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,0.6)",
                }}
              />
              <div
                className="absolute -left-1 top-1/2 h-[1.5px] w-4 -translate-y-1/2 sm:w-5"
                style={{ background: "rgba(160,140,110,0.5)" }}
              />
            </div>
          ))}
        </div>

        {/* Stitching border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-lg sm:inset-4"
          style={{
            border: "1.5px dashed rgba(200,170,120,0.18)",
          }}
        />

        {/* Corner identity icons */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          {/* Top-left: Pencil/pen */}
          <motion.svg
            className="absolute top-5 left-14 opacity-20 sm:left-16"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            initial={{ opacity: 0, x: -10, rotate: -45 }}
            animate={{ opacity: 0.2, x: 0, rotate: 0 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
          >
            <path
              d="M17 3l4 4L7 21H3v-4L17 3z"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <line x1="14" y1="6" x2="18" y2="10" stroke="#c8a878" strokeWidth="1" />
          </motion.svg>

          {/* Top-right: pixel heart (gamer) */}
          <motion.svg
            className="absolute top-5 right-5 opacity-20 sm:right-6"
            width="22"
            height="20"
            viewBox="0 0 22 20"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6, type: "spring", stiffness: 200 }}
          >
            <path
              d="M11 18 C6 13 1 9 1 5 A4.5 4.5 0 0 1 5.5 0.5 C7.5 0.5 9.5 2 11 4 C12.5 2 14.5 0.5 16.5 0.5 A4.5 4.5 0 0 1 21 5 C21 9 16 13 11 18Z"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1.2"
            />
          </motion.svg>

          {/* Bottom-left: Shield (cybersecurity) */}
          <motion.svg
            className="absolute bottom-6 left-14 opacity-20 sm:left-16"
            width="22"
            height="26"
            viewBox="0 0 22 26"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.2, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <path
              d="M11 1L2 5v8c0 5.5 3.8 10.7 9 12 5.2-1.3 9-6.5 9-12V5L11 1z"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1.2"
            />
            <path
              d="M8 13l3 3 5-6"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Bottom-right: Terminal/braces (code) */}
          <motion.svg
            className="absolute bottom-6 right-5 opacity-20 sm:right-6"
            width="28"
            height="24"
            viewBox="0 0 28 24"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 0.2, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <path
              d="M4 2 C2 2 1 3 1 5 L1 9 C1 10 0 11 0 12 C0 13 1 14 1 15 L1 19 C1 21 2 22 4 22"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M24 2 C26 2 27 3 27 5 L27 9 C27 10 28 11 28 12 C28 13 27 14 27 15 L27 19 C27 21 26 22 24 22"
              fill="none"
              stroke="#c8a878"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <text
              x="14"
              y="15"
              textAnchor="middle"
              fontSize="8"
              fill="#c8a878"
              fontFamily="monospace"
            >
              /&gt;
            </text>
          </motion.svg>
        </div>

        {/* Title */}
        <motion.h1
          className="relative z-10 text-center font-sans text-4xl font-bold tracking-wide sm:text-5xl"
          style={{
            color: "#f2d898",
            textShadow:
              "0 2px 10px rgba(0,0,0,0.4), 0 0 30px rgba(220,180,80,0.08)",
          }}
          initial={{ y: 20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            delay: 0.4, 
            duration: 0.8, 
            type: "spring",
            stiffness: 100
          }}
        >
          {"Ishit's Workspace"}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="relative z-10 max-w-sm text-center font-serif text-base tracking-wide sm:text-lg"
          style={{ color: "#c8b088" }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Tech student &middot; Artist &middot; Gamer &middot; Security & AI
          builder
        </motion.p>

        {/* Divider */}
        <motion.div
          className="relative z-10 my-1 w-28 sm:w-32"
          style={{ borderTop: "1px solid rgba(200,170,120,0.2)" }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeInOut" }}
        />

        {/* Open cue - more inviting */}
        <motion.div
          className="relative z-10 mt-3 flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.span
            className="font-serif text-sm tracking-widest"
            style={{ color: "#a08860" }}
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Click to open my sketchbook
          </motion.span>
          <motion.svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M10 4 L10 14 M6 10 L10 14 L14 10"
              stroke="#a08860"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}
