"use client";

import { motion } from "framer-motion";

function FloatingCoin({ delay, x, size }: { delay: number; x: string; size: number }) {
  return (
    <motion.svg
      className="absolute"
      style={{ left: x, bottom: "-30px" }}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: [0, -120, -200, -260],
        opacity: [0, 0.5, 0.5, 0],
        rotate: [0, 10, -10, 0],
      }}
      transition={{
        duration: 5,
        delay,
        repeat: Infinity,
        ease: "easeOut",
      }}
    >
      <circle cx="12" cy="12" r="10" fill="#f6c944" stroke="#c9960c" strokeWidth="1.5" />
      <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c9960c">$</text>
    </motion.svg>
  );
}

function MarioPipe({ side, bottom }: { side: "left" | "right"; bottom: string }) {
  const posClass = side === "left" ? "left-[3%] md:left-[6%]" : "right-[3%] md:right-[6%]";
  return (
    <div className={`absolute ${posClass}`} style={{ bottom }}>
      {/* Pipe rim */}
      <div
        className="h-5 w-16 rounded-t-md md:h-6 md:w-20"
        style={{ background: "linear-gradient(180deg, #4aa84a 0%, #2d8a2d 100%)", border: "2px solid #1a6b1a", borderBottom: "none" }}
      />
      {/* Pipe body */}
      <div
        className="mx-1 h-20 w-14 md:mx-1.5 md:h-28 md:w-17"
        style={{ background: "linear-gradient(90deg, #2d8a2d 0%, #4aa84a 40%, #3a9a3a 100%)", borderLeft: "2px solid #1a6b1a", borderRight: "2px solid #1a6b1a" }}
      />
    </div>
  );
}

function MarioCharacter() {
  return (
    <motion.div
      className="absolute hidden lg:block"
      style={{ left: "7%", bottom: "90px" }}
      animate={{
        y: [0, -30, 0],
      }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut",
        repeatDelay: 2,
      }}
    >
      {/* Simple pixel-style Mario */}
      <svg width="32" height="40" viewBox="0 0 16 20" className="opacity-60">
        {/* Hat */}
        <rect x="3" y="0" width="10" height="3" rx="1" fill="#e8302c" />
        {/* Face */}
        <rect x="2" y="3" width="12" height="5" rx="1" fill="#f8b878" />
        {/* Eyes */}
        <rect x="4" y="4" width="2" height="2" fill="#2a1a0a" />
        <rect x="10" y="4" width="2" height="2" fill="#2a1a0a" />
        {/* Mustache */}
        <rect x="4" y="6" width="8" height="1" fill="#5a3010" />
        {/* Body */}
        <rect x="3" y="8" width="10" height="5" rx="1" fill="#e8302c" />
        {/* Overalls */}
        <rect x="4" y="10" width="8" height="3" rx="0.5" fill="#2855c4" />
        {/* Buttons */}
        <rect x="6" y="11" width="1" height="1" fill="#f6c944" />
        <rect x="9" y="11" width="1" height="1" fill="#f6c944" />
        {/* Legs */}
        <rect x="3" y="13" width="4" height="4" fill="#2855c4" />
        <rect x="9" y="13" width="4" height="4" fill="#2855c4" />
        {/* Shoes */}
        <rect x="2" y="17" width="5" height="3" rx="1" fill="#5a3010" />
        <rect x="9" y="17" width="5" height="3" rx="1" fill="#5a3010" />
      </svg>
    </motion.div>
  );
}

function PixelCloud({ left, top, scale, delay }: { left: string; top: string; scale: number; delay: number }) {
  return (
    <motion.svg
      className="absolute opacity-15"
      style={{ left, top }}
      width={60 * scale}
      height={30 * scale}
      viewBox="0 0 60 30"
      animate={{ x: [0, 20, 0] }}
      transition={{ duration: 12, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="10" y="15" width="40" height="10" rx="3" fill="white" />
      <rect x="15" y="8" width="12" height="14" rx="4" fill="white" />
      <rect x="30" y="5" width="14" height="18" rx="5" fill="white" />
      <rect x="22" y="10" width="10" height="12" rx="3" fill="white" />
    </motion.svg>
  );
}

function QuestionBlock({ left, bottom, delay }: { left: string; bottom: string; delay: number }) {
  return (
    <motion.div
      className="absolute opacity-40"
      style={{ left, bottom }}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 2.5, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="28" height="28" viewBox="0 0 28 28">
        <rect x="1" y="1" width="26" height="26" rx="3" fill="#e8a840" stroke="#b87820" strokeWidth="1.5" />
        <rect x="3" y="3" width="22" height="2" fill="#f8d060" opacity="0.6" />
        <text x="14" y="20" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#b87820">?</text>
      </svg>
    </motion.div>
  );
}

function PixelStar({ left, top, delay }: { left: string; top: string; delay: number }) {
  return (
    <motion.svg
      className="absolute opacity-25"
      style={{ left, top }}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      animate={{ scale: [1, 1.3, 1], rotate: [0, 15, 0], opacity: [0.2, 0.45, 0.2] }}
      transition={{ duration: 3, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <polygon points="9,1 11,7 17,7 12,11 14,17 9,13 4,17 6,11 1,7 7,7" fill="#f6c944" />
    </motion.svg>
  );
}

function PixelMushroom({ left, bottom }: { left: string; bottom: string }) {
  return (
    <div className="absolute opacity-40" style={{ left, bottom }}>
      <svg width="24" height="26" viewBox="0 0 24 26">
        {/* Cap */}
        <ellipse cx="12" cy="10" rx="11" ry="9" fill="#e8302c" />
        <circle cx="6" cy="8" r="3" fill="white" />
        <circle cx="16" cy="6" r="2.5" fill="white" />
        <circle cx="12" cy="12" r="2" fill="white" />
        {/* Stem */}
        <rect x="7" y="16" width="10" height="8" rx="2" fill="#f4e8d0" stroke="#d4c8b0" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

export function DeskBackground({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        background: "linear-gradient(170deg, #3a2518 0%, #4a2e1a 25%, #3d2215 50%, #2e1a10 100%)",
      }}
    >
      {/* Warm ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 30% 20%, rgba(255, 160, 60, 0.08) 0%, transparent 70%),
            radial-gradient(ellipse 50% 60% at 70% 80%, rgba(200, 100, 40, 0.06) 0%, transparent 70%),
            radial-gradient(ellipse 80% 40% at 50% 50%, rgba(180, 120, 60, 0.04) 0%, transparent 60%)
          `,
        }}
      />

      {/* Subtle wood grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            95deg,
            transparent,
            transparent 60px,
            rgba(120, 80, 40, 0.15) 60px,
            rgba(120, 80, 40, 0.15) 61px
          )`,
        }}
      />

      {/* Gaming elements - only on larger screens */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {/* Pipes */}
        <MarioPipe side="left" bottom="-10px" />
        <MarioPipe side="right" bottom="-10px" />

        {/* Mario jumping near left pipe */}
        <MarioCharacter />

        {/* Floating coins */}
        <FloatingCoin delay={0} x="5%" size={18} />
        <FloatingCoin delay={1.5} x="92%" size={16} />
        <FloatingCoin delay={3} x="15%" size={14} />
        <FloatingCoin delay={4.2} x="85%" size={18} />

        {/* Pixel clouds drifting */}
        <PixelCloud left="5%" top="5%" scale={1} delay={0} />
        <PixelCloud left="65%" top="3%" scale={0.8} delay={4} />
        <PixelCloud left="35%" top="8%" scale={0.6} delay={8} />

        {/* Question blocks */}
        <QuestionBlock left="20%" bottom="18%" delay={0.5} />
        <QuestionBlock left="78%" bottom="22%" delay={1.8} />

        {/* Stars twinkling */}
        <PixelStar left="12%" top="20%" delay={0} />
        <PixelStar left="88%" top="15%" delay={1} />
        <PixelStar left="50%" top="6%" delay={2} />
        <PixelStar left="25%" top="35%" delay={0.5} />
        <PixelStar left="75%" top="30%" delay={1.5} />

        {/* Mushrooms near pipes */}
        <PixelMushroom left="18%" bottom="5%" />
        <PixelMushroom left="76%" bottom="8%" />

        {/* Ground blocks at bottom */}
        <div className="absolute bottom-0 left-0 right-0 flex opacity-20">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="h-6 shrink-0"
              style={{
                width: "calc(100% / 20)",
                background: i % 2 === 0
                  ? "linear-gradient(180deg, #c87830 0%, #a05020 100%)"
                  : "linear-gradient(180deg, #a05020 0%, #804018 100%)",
                borderTop: "1px solid rgba(255,200,100,0.15)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Mobile gaming accents */}
      <div className="pointer-events-none absolute inset-0 md:hidden">
        <PixelStar left="8%" top="10%" delay={0} />
        <PixelStar left="85%" top="8%" delay={1} />
        <PixelStar left="45%" top="4%" delay={2} />
        <QuestionBlock left="10%" bottom="8%" delay={0.5} />
        <QuestionBlock left="80%" bottom="10%" delay={1.8} />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
