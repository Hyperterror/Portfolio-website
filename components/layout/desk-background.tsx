"use client";

import { motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

/* Floating dust mote -- drifts slowly upward and fades */
function DustMote({
  x,
  y,
  delay,
  duration,
  size,
}: {
  x: number;
  y: number;
  delay: number;
  duration: number;
  size: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: "rgba(255,210,130,0.35)",
        boxShadow: `0 0 ${size * 2}px ${size}px rgba(255,190,100,0.12)`,
      }}
      animate={{
        y: [0, -60 - Math.random() * 40, -120 - Math.random() * 60],
        x: [0, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 50],
        opacity: [0, 0.7, 0],
        scale: [0.3, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* Warm ember -- small glowing dot that floats and pulses */
function Ember({
  x,
  y,
  delay,
  duration,
}: {
  x: number;
  y: number;
  delay: number;
  duration: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: 2,
        height: 2,
        background: "rgba(255,160,60,0.6)",
        boxShadow: "0 0 4px 2px rgba(255,140,40,0.2)",
      }}
      animate={{
        y: [0, -30 - Math.random() * 20],
        x: [0, (Math.random() - 0.5) * 20],
        opacity: [0, 0.9, 0.4, 0],
        scale: [0.5, 1.2, 0.8, 0.2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* Soft orb -- larger slow-moving ambient light */
function SoftOrb({
  x,
  y,
  delay,
  size,
}: {
  x: number;
  y: number;
  delay: number;
  size: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: "radial-gradient(circle, rgba(255,200,120,0.08) 0%, transparent 70%)",
      }}
      animate={{
        x: [0, 15, -10, 0],
        y: [0, -12, 8, 0],
        opacity: [0.3, 0.6, 0.4, 0.3],
        scale: [0.9, 1.1, 0.95, 0.9],
      }}
      transition={{
        duration: 12 + Math.random() * 6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* Particle field generator -- creates random dust motes, embers, and orbs */
function ParticleField() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    // Use a seeded random for consistent SSR/client rendering
    const seed = 12345;
    let currentSeed = seed;
    const seededRandom = () => {
      currentSeed = (currentSeed * 9301 + 49297) % 233280;
      return currentSeed / 233280;
    };

    const dustMotes = Array.from({ length: 25 }, (_, i) => ({
      type: "dust" as const,
      x: seededRandom() * 100,
      y: 20 + seededRandom() * 70,
      delay: seededRandom() * 8,
      duration: 6 + seededRandom() * 6,
      size: 1.5 + seededRandom() * 3,
    }));

    const embers = Array.from({ length: 15 }, (_, i) => ({
      type: "ember" as const,
      x: seededRandom() * 100,
      y: 30 + seededRandom() * 60,
      delay: seededRandom() * 10,
      duration: 4 + seededRandom() * 4,
    }));

    const orbs = Array.from({ length: 6 }, (_, i) => ({
      type: "orb" as const,
      x: 10 + seededRandom() * 80,
      y: 10 + seededRandom() * 80,
      delay: seededRandom() * 4,
      size: 60 + seededRandom() * 80,
    }));

    return { dustMotes, embers, orbs };
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft ambient orbs */}
      {particles.orbs.map((p, i) => (
        <SoftOrb key={`orb-${i}`} x={p.x} y={p.y} delay={p.delay} size={p.size} />
      ))}
      {/* Floating dust motes */}
      {particles.dustMotes.map((p, i) => (
        <DustMote
          key={`dust-${i}`}
          x={p.x}
          y={p.y}
          delay={p.delay}
          duration={p.duration}
          size={p.size}
        />
      ))}
      {/* Tiny embers */}
      {particles.embers.map((p, i) => (
        <Ember
          key={`ember-${i}`}
          x={p.x}
          y={p.y}
          delay={p.delay}
          duration={p.duration}
        />
      ))}
    </div>
  );
}

/* Tiny twinkling star */
function Sparkle({
  x,
  y,
  delay,
  size = 3,
}: {
  x: string;
  y: string;
  delay: number;
  size?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: "rgba(255,220,140,0.6)",
        boxShadow: "0 0 6px 1px rgba(255,200,100,0.3)",
      }}
      animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 0.5] }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

/* Small retro pixel heart sitting on the desk */
function PixelHeart({ x, y }: { x: string; y: string }) {
  return (
    <svg
      className="absolute opacity-[0.25]"
      style={{ left: x, top: y }}
      width="20"
      height="18"
      viewBox="0 0 16 14"
    >
      <path
        d="M8 13 C4 9 0 6 0 3.5 A3.5 3.5 0 0 1 3.5 0 C5 0 6.5 1 8 3 C9.5 1 11 0 12.5 0 A3.5 3.5 0 0 1 16 3.5 C16 6 12 9 8 13Z"
        fill="#e07060"
      />
    </svg>
  );
}

/* Small retro coin icon */
function PixelCoin({ x, y }: { x: string; y: string }) {
  return (
    <svg
      className="absolute opacity-[0.25]"
      style={{ left: x, top: y }}
      width="18"
      height="18"
      viewBox="0 0 14 14"
    >
      <circle cx="7" cy="7" r="6" fill="#d4a030" stroke="#a07020" strokeWidth="1" />
      <text
        x="7"
        y="10"
        textAnchor="middle"
        fontSize="7"
        fontWeight="bold"
        fill="#a07020"
      >
        $
      </text>
    </svg>
  );
}

/* Tiny retro character */
function PixelCharacter({ x, y }: { x: string; y: string }) {
  return (
    <svg
      className="absolute opacity-[0.22]"
      style={{ left: x, top: y }}
      width="16"
      height="24"
      viewBox="0 0 12 18"
    >
      <rect x="3" y="0" width="6" height="4" rx="1" fill="#e07060" />
      <rect x="2" y="4" width="8" height="5" rx="1" fill="#f0c89c" />
      <rect x="2" y="9" width="8" height="4" rx="0.5" fill="#5080c0" />
      <rect x="2" y="13" width="3" height="3" fill="#5080c0" />
      <rect x="7" y="13" width="3" height="3" fill="#5080c0" />
      <rect x="1" y="16" width="4" height="2" rx="0.5" fill="#6a4030" />
      <rect x="7" y="16" width="4" height="2" rx="0.5" fill="#6a4030" />
    </svg>
  );
}

/* Sticky note with "Now playing:" */
function StickyNote({ x, y }: { x: string; y: string }) {
  return (
    <motion.div
      className="absolute hidden lg:block"
      style={{ left: x, top: y }}
      animate={{ rotate: [-1.5, 0.5, -1.5] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="rounded-sm px-4 py-3"
        style={{
          width: 140,
          background: "linear-gradient(135deg, #f5e5a0 0%, #e8d580 100%)",
          boxShadow: "2px 3px 12px rgba(0,0,0,0.35)",
          transform: "rotate(-3deg)",
        }}
      >
        <p
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: 14,
            color: "#5a4020",
            lineHeight: 1.3,
            fontWeight: 700,
          }}
        >
          Now playing:
        </p>
        <p
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: 13,
            color: "#7a6040",
            lineHeight: 1.3,
            marginTop: 2,
          }}
        >
          Hollow Knight
        </p>
      </div>
    </motion.div>
  );
}

/* Pencils cluster on the left of the desk */
function Pencils() {
  return (
    <div className="absolute hidden lg:block" style={{ left: "3%", top: "16%" }}>
      <svg width="110" height="220" viewBox="0 0 90 180" className="opacity-[0.30]" style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.3))" }}>
        {/* Pencil 1 */}
        <g transform="rotate(-8 45 90)">
          <rect x="10" y="30" width="8" height="120" rx="1" fill="#e8c060" />
          <polygon points="10,150 18,150 14,168" fill="#f0d0a0" />
          <rect x="10" y="30" width="8" height="16" rx="1" fill="#d06040" />
          <rect x="10" y="148" width="8" height="4" fill="#808080" />
        </g>
        {/* Pencil 2 */}
        <g transform="rotate(3 45 90)">
          <rect x="28" y="20" width="7" height="110" rx="1" fill="#4a80c0" />
          <polygon points="28,130 35,130 31.5,146" fill="#f0d0a0" />
          <rect x="28" y="20" width="7" height="14" rx="1" fill="#c8a040" />
          <rect x="28" y="128" width="7" height="4" fill="#808080" />
        </g>
        {/* Fineliner */}
        <g transform="rotate(-3 45 90)">
          <rect x="50" y="40" width="6" height="100" rx="1" fill="#303030" />
          <rect x="50" y="40" width="6" height="24" rx="1" fill="#505050" />
          <polygon points="50,140 56,140 53,152" fill="#202020" />
        </g>
        {/* Eraser */}
        <rect x="68" y="90" width="18" height="32" rx="3" fill="#e8a0a8" opacity="0.9" />
        <rect x="68" y="90" width="18" height="8" rx="2" fill="#3060a0" opacity="0.7" />
      </svg>
    </div>
  );
}

/* Controller on the right side */
function GameController() {
  return (
    <div className="absolute hidden lg:block" style={{ right: "4%", top: "22%" }}>
      <svg
        width="130"
        height="85"
        viewBox="0 0 100 65"
        className="opacity-[0.35]"
        style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.4))" }}
      >
        <path
          d="M15 32 C15 14 25 5 50 5 C75 5 85 14 85 32 C85 50 75 60 68 60 L62 48 L38 48 L32 60 C25 60 15 50 15 32Z"
          fill="#555"
          stroke="#777"
          strokeWidth="1.5"
        />
        {/* D-pad */}
        <rect x="25" y="27" width="14" height="5" rx="1" fill="#444" />
        <rect x="30" y="22" width="5" height="14" rx="1" fill="#444" />
        {/* Buttons */}
        <circle cx="68" cy="24" r="3.5" fill="#e05555" />
        <circle cx="76" cy="30" r="3.5" fill="#55c055" />
        <circle cx="60" cy="30" r="3.5" fill="#5570e0" />
        <circle cx="68" cy="36" r="3.5" fill="#e0c050" />
        {/* Sticks */}
        <circle cx="38" cy="40" r="5" fill="#666" stroke="#888" strokeWidth="0.5" />
        <circle cx="62" cy="40" r="5" fill="#666" stroke="#888" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

/* Headphones on the right */
function Headphones() {
  return (
    <div className="absolute hidden lg:block" style={{ right: "2%", top: "50%" }}>
      <svg
        width="110"
        height="95"
        viewBox="0 0 80 70"
        className="opacity-[0.30]"
        style={{ transform: "rotate(15deg)", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.3))" }}
      >
        <path
          d="M15 35 C15 15 25 5 40 5 C55 5 65 15 65 35"
          fill="none"
          stroke="#666"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ellipse cx="15" cy="42" rx="8" ry="14" fill="#555" />
        <ellipse cx="65" cy="42" rx="8" ry="14" fill="#555" />
        <ellipse cx="15" cy="42" rx="5" ry="10" fill="#777" />
        <ellipse cx="65" cy="42" rx="5" ry="10" fill="#777" />
      </svg>
    </div>
  );
}

/* Mechanical keyboard with subtle RGB glow */
function MiniKeyboard() {
  return (
    <div className="absolute hidden lg:block" style={{ right: "5%", bottom: "12%" }}>
      <svg
        width="160"
        height="60"
        viewBox="0 0 120 45"
        className="opacity-[0.32]"
        style={{ transform: "rotate(-5deg)", filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.35))" }}
      >
        <rect x="0" y="0" width="120" height="45" rx="4" fill="#4a4a4a" />
        {/* Key rows */}
        {[0, 1, 2].map((row) =>
          Array.from({ length: 10 }).map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={6 + col * 11}
              y={5 + row * 13}
              width="9"
              height="10"
              rx="1.5"
              fill="#5c5c5c"
            />
          ))
        )}
        {/* RGB underglow */}
        <rect x="0" y="42" width="120" height="3" rx="1" fill="url(#rgbGlow)" opacity="0.7" />
        <defs>
          <linearGradient id="rgbGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e06060" />
            <stop offset="33%" stopColor="#60c060" />
            <stop offset="66%" stopColor="#6060e0" />
            <stop offset="100%" stopColor="#e06060" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* Blurred half-open sketchbook page */
function SketchbookPage() {
  return (
    <div
      className="absolute hidden lg:block"
      style={{ left: "2%", bottom: "12%", transform: "rotate(-8deg)" }}
    >
      <div
        className="rounded-sm"
        style={{
          width: 100,
          height: 120,
          background: "linear-gradient(135deg, #f5edd8 0%, #e8dcc0 100%)",
          boxShadow: "3px 4px 12px rgba(0,0,0,0.3)",
          opacity: 0.28,
          filter: "blur(0.3px)",
          overflow: "hidden",
        }}
      >
        {/* Faint sketch lines */}
        <svg width="80" height="100" viewBox="0 0 80 100">
          <circle cx="40" cy="30" r="14" fill="none" stroke="#b0a080" strokeWidth="0.8" />
          <path d="M26 44 Q40 55 54 44 Q54 75 40 80 Q26 75 26 44Z" fill="none" stroke="#b0a080" strokeWidth="0.8" />
          <circle cx="36" cy="27" r="1.5" fill="#b0a080" />
          <circle cx="44" cy="27" r="1.5" fill="#b0a080" />
          <path d="M37 34 Q40 37 43 34" fill="none" stroke="#b0a080" strokeWidth="0.6" />
        </svg>
      </div>
    </div>
  );
}

export function DeskBackground({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(170deg, #3a2518 0%, #2e1e12 30%, #241810 60%, #1a120c 100%)",
      }}
    >
      {/* Warm ambient glow centered on notebook */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 50% 45%, rgba(255,180,80,0.10) 0%, transparent 70%),
            radial-gradient(ellipse 40% 35% at 50% 45%, rgba(255,200,120,0.06) 0%, transparent 50%)
          `,
        }}
      />

      {/* Vignette - darker edges */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 65% at 50% 50%, transparent 40%, rgba(10,6,2,0.6) 100%)",
        }}
      />

      {/* Subtle wood grain / desk mat texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              92deg,
              transparent,
              transparent 80px,
              rgba(140,100,50,0.12) 80px,
              rgba(140,100,50,0.12) 81px
            ),
            repeating-linear-gradient(
              88deg,
              transparent,
              transparent 130px,
              rgba(100,70,30,0.08) 130px,
              rgba(100,70,30,0.08) 131px
            )
          `,
        }}
      />

      {/* Desk elements - left side (art/drawing items) */}
      <Pencils />
      <SketchbookPage />

      {/* Desk elements - right side (gaming/tech items) */}
      <GameController />
      <Headphones />
      <MiniKeyboard />
      <StickyNote x="82%" y="14%" />

      {/* Retro pixel icons scattered very subtly */}
      <div className="pointer-events-none absolute inset-0">
        <PixelHeart x="8%" y="75%" />
        <PixelCoin x="90%" y="72%" />
        <PixelCharacter x="92%" y="82%" />
        <PixelHeart x="88%" y="20%" />
        <PixelCoin x="6%" y="40%" />
      </div>

      {/* Sparkles - very subtle */}
      <div className="pointer-events-none absolute inset-0">
        <Sparkle x="15%" y="12%" delay={0} size={2.5} />
        <Sparkle x="82%" y="18%" delay={1.2} size={2} />
        <Sparkle x="10%" y="60%" delay={2.5} size={3} />
        <Sparkle x="88%" y="55%" delay={0.8} size={2} />
        <Sparkle x="50%" y="8%" delay={1.8} size={2.5} />
        <Sparkle x="30%" y="85%" delay={3} size={2} />
        <Sparkle x="72%" y="80%" delay={0.5} size={2.5} />
      </div>

      {/* Floating particles layer */}
      <ParticleField />

      {/* Mobile: simplified warm background */}
      <div className="pointer-events-none absolute inset-0 lg:hidden">
        <Sparkle x="10%" y="8%" delay={0} size={2} />
        <Sparkle x="85%" y="12%" delay={1} size={2} />
        <Sparkle x="50%" y="5%" delay={2} size={2.5} />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
