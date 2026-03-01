"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/* ── Floating dust mote ── */
function DustMote({ x, y, delay, dur, size }: { x: number; y: number; delay: number; dur: number; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: "rgba(255,210,130,0.40)",
        boxShadow: `0 0 ${size * 3}px ${size}px rgba(255,190,100,0.14)`,
      }}
      animate={{
        y: [0, -(50 + Math.random() * 50), -(100 + Math.random() * 50)],
        x: [0, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 60],
        opacity: [0, 0.8, 0],
        scale: [0.3, 1, 0.4],
      }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Warm ember ── */
function Ember({ x, y, delay, dur }: { x: number; y: number; delay: number; dur: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: 2.5,
        height: 2.5,
        background: "rgba(255,160,60,0.65)",
        boxShadow: "0 0 6px 3px rgba(255,140,40,0.18)",
      }}
      animate={{
        y: [0, -(25 + Math.random() * 25)],
        x: [0, (Math.random() - 0.5) * 24],
        opacity: [0, 1, 0.5, 0],
        scale: [0.4, 1.3, 0.7, 0],
      }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Soft orb -- larger ambient glow ── */
function SoftOrb({ x, y, delay, size }: { x: number; y: number; delay: number; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: "radial-gradient(circle, rgba(255,200,120,0.07) 0%, transparent 70%)",
      }}
      animate={{
        x: [0, 12, -8, 0],
        y: [0, -10, 6, 0],
        opacity: [0.25, 0.55, 0.35, 0.25],
        scale: [0.92, 1.08, 0.96, 0.92],
      }}
      transition={{ duration: 14 + Math.random() * 6, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Particle field ── */
function ParticleField() {
  const p = useMemo(() => ({
    dust: Array.from({ length: 30 }, () => ({
      x: Math.random() * 100,
      y: 15 + Math.random() * 75,
      delay: Math.random() * 9,
      dur: 7 + Math.random() * 6,
      size: 1.5 + Math.random() * 3.5,
    })),
    embers: Array.from({ length: 18 }, () => ({
      x: Math.random() * 100,
      y: 25 + Math.random() * 65,
      delay: Math.random() * 11,
      dur: 4 + Math.random() * 5,
    })),
    orbs: Array.from({ length: 7 }, () => ({
      x: 8 + Math.random() * 84,
      y: 8 + Math.random() * 84,
      delay: Math.random() * 5,
      size: 70 + Math.random() * 90,
    })),
  }), []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {p.orbs.map((o, i) => <SoftOrb key={`o${i}`} {...o} />)}
      {p.dust.map((d, i) => <DustMote key={`d${i}`} {...d} />)}
      {p.embers.map((e, i) => <Ember key={`e${i}`} {...e} />)}
    </div>
  );
}

/* ── Twinkling sparkle ── */
function Sparkle({ x, y, delay, size = 3 }: { x: string; y: string; delay: number; size?: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: x, top: y, width: size, height: size,
        background: "rgba(255,220,140,0.65)",
        boxShadow: "0 0 8px 2px rgba(255,200,100,0.25)",
      }}
      animate={{ opacity: [0, 0.9, 0], scale: [0.4, 1, 0.4] }}
      transition={{ duration: 3.5, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Desk item: Pencils cluster (left) ── */
function Pencils() {
  return (
    <div className="absolute hidden lg:block" style={{ left: "3%", top: "14%" }}>
      <svg width="110" height="220" viewBox="0 0 90 180" className="opacity-30" style={{ filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.35))" }}>
        <g transform="rotate(-8 45 90)">
          <rect x="10" y="30" width="8" height="120" rx="1" fill="#e8c060" />
          <polygon points="10,150 18,150 14,168" fill="#f0d0a0" />
          <rect x="10" y="30" width="8" height="16" rx="1" fill="#d06040" />
          <rect x="10" y="148" width="8" height="4" fill="#808080" />
        </g>
        <g transform="rotate(3 45 90)">
          <rect x="28" y="20" width="7" height="110" rx="1" fill="#4a80c0" />
          <polygon points="28,130 35,130 31.5,146" fill="#f0d0a0" />
          <rect x="28" y="20" width="7" height="14" rx="1" fill="#c8a040" />
          <rect x="28" y="128" width="7" height="4" fill="#808080" />
        </g>
        <g transform="rotate(-3 45 90)">
          <rect x="50" y="40" width="6" height="100" rx="1" fill="#303030" />
          <rect x="50" y="40" width="6" height="24" rx="1" fill="#505050" />
          <polygon points="50,140 56,140 53,152" fill="#202020" />
        </g>
        <rect x="68" y="90" width="18" height="32" rx="3" fill="#e8a0a8" opacity="0.9" />
        <rect x="68" y="90" width="18" height="8" rx="2" fill="#3060a0" opacity="0.7" />
      </svg>
    </div>
  );
}

/* ── Desk item: Sketchbook page (left bottom) ── */
function SketchbookPage() {
  return (
    <div className="absolute hidden lg:block" style={{ left: "2%", bottom: "10%", transform: "rotate(-8deg)" }}>
      <div className="rounded-sm" style={{
        width: 100, height: 120,
        background: "linear-gradient(135deg, #f5edd8 0%, #e8dcc0 100%)",
        boxShadow: "3px 4px 14px rgba(0,0,0,0.30)", opacity: 0.28,
        overflow: "hidden",
      }}>
        <svg width="80" height="100" viewBox="0 0 80 100">
          <circle cx="40" cy="30" r="14" fill="none" stroke="#b0a080" strokeWidth="0.8" />
          <path d="M26 44 Q40 55 54 44 Q54 75 40 80 Q26 75 26 44Z" fill="none" stroke="#b0a080" strokeWidth="0.8" />
        </svg>
      </div>
    </div>
  );
}

/* ── Desk item: Game controller (right) ── */
function GameController() {
  return (
    <div className="absolute hidden lg:block" style={{ right: "4%", top: "18%" }}>
      <svg width="140" height="90" viewBox="0 0 100 65" className="opacity-35" style={{ filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.4))" }}>
        <path d="M15 32 C15 14 25 5 50 5 C75 5 85 14 85 32 C85 50 75 60 68 60 L62 48 L38 48 L32 60 C25 60 15 50 15 32Z" fill="#555" stroke="#777" strokeWidth="1.5" />
        <rect x="25" y="27" width="14" height="5" rx="1" fill="#444" />
        <rect x="30" y="22" width="5" height="14" rx="1" fill="#444" />
        <circle cx="68" cy="24" r="3.5" fill="#e05555" />
        <circle cx="76" cy="30" r="3.5" fill="#55c055" />
        <circle cx="60" cy="30" r="3.5" fill="#5570e0" />
        <circle cx="68" cy="36" r="3.5" fill="#e0c050" />
        <circle cx="38" cy="40" r="5" fill="#666" stroke="#888" strokeWidth="0.5" />
        <circle cx="62" cy="40" r="5" fill="#666" stroke="#888" strokeWidth="0.5" />
      </svg>
    </div>
  );
}

/* ── Desk item: Headphones (right) ── */
function Headphones() {
  return (
    <div className="absolute hidden lg:block" style={{ right: "2%", top: "46%" }}>
      <svg width="115" height="100" viewBox="0 0 80 70" className="opacity-30" style={{ transform: "rotate(15deg)", filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))" }}>
        <path d="M15 35 C15 15 25 5 40 5 C55 5 65 15 65 35" fill="none" stroke="#666" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="15" cy="42" rx="8" ry="14" fill="#555" />
        <ellipse cx="65" cy="42" rx="8" ry="14" fill="#555" />
        <ellipse cx="15" cy="42" rx="5" ry="10" fill="#777" />
        <ellipse cx="65" cy="42" rx="5" ry="10" fill="#777" />
      </svg>
    </div>
  );
}

/* ── Desk item: Keyboard with RGB (right bottom) ── */
function MiniKeyboard() {
  return (
    <div className="absolute hidden lg:block" style={{ right: "5%", bottom: "10%" }}>
      <svg width="170" height="65" viewBox="0 0 120 45" className="opacity-32" style={{ transform: "rotate(-5deg)", filter: "drop-shadow(0 3px 12px rgba(0,0,0,0.35))" }}>
        <rect x="0" y="0" width="120" height="45" rx="4" fill="#4a4a4a" />
        {[0, 1, 2].map((row) =>
          Array.from({ length: 10 }).map((_, col) => (
            <rect key={`${row}-${col}`} x={6 + col * 11} y={5 + row * 13} width="9" height="10" rx="1.5" fill="#5c5c5c" />
          ))
        )}
        <rect x="0" y="42" width="120" height="3" rx="1" fill="url(#rgbGlow)" opacity="0.65" />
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

/* ── Desk item: Sticky note ── */
function StickyNote() {
  return (
    <motion.div
      className="absolute hidden lg:block"
      style={{ right: "6%", top: "12%" }}
      animate={{ rotate: [-1.5, 0.5, -1.5] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="rounded-sm px-4 py-3" style={{
        width: 140,
        background: "linear-gradient(135deg, #f5e5a0 0%, #e8d580 100%)",
        boxShadow: "2px 3px 14px rgba(0,0,0,0.35)",
        transform: "rotate(-3deg)",
      }}>
        <p style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#5a4020", lineHeight: 1.3, fontWeight: 700 }}>
          Now playing:
        </p>
        <p style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "#7a6040", lineHeight: 1.3, marginTop: 2 }}>
          Hollow Knight
        </p>
      </div>
    </motion.div>
  );
}

/* ── Pixel heart ── */
function PixelHeart({ x, y }: { x: string; y: string }) {
  return (
    <svg className="absolute opacity-20" style={{ left: x, top: y }} width="18" height="16" viewBox="0 0 16 14">
      <path d="M8 13 C4 9 0 6 0 3.5 A3.5 3.5 0 0 1 3.5 0 C5 0 6.5 1 8 3 C9.5 1 11 0 12.5 0 A3.5 3.5 0 0 1 16 3.5 C16 6 12 9 8 13Z" fill="#e07060" />
    </svg>
  );
}

/* ── Pixel coin ── */
function PixelCoin({ x, y }: { x: string; y: string }) {
  return (
    <svg className="absolute opacity-20" style={{ left: x, top: y }} width="16" height="16" viewBox="0 0 14 14">
      <circle cx="7" cy="7" r="6" fill="#d4a030" stroke="#a07020" strokeWidth="1" />
      <text x="7" y="10" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#a07020">$</text>
    </svg>
  );
}

export function DeskBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden" style={{
      background: "linear-gradient(168deg, #3a2518 0%, #2c1c10 30%, #20140c 60%, #160e08 100%)",
    }}>
      {/* Warm central glow illuminating the notebook */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: `
          radial-gradient(ellipse 60% 50% at 50% 45%, rgba(255,180,80,0.12) 0%, transparent 70%),
          radial-gradient(ellipse 35% 30% at 50% 45%, rgba(255,200,120,0.07) 0%, transparent 50%)
        `,
      }} />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(ellipse 68% 62% at 50% 50%, transparent 35%, rgba(8,4,1,0.65) 100%)",
      }} />

      {/* Subtle wood-grain desk texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]" style={{
        backgroundImage: `
          repeating-linear-gradient(92deg, transparent, transparent 80px, rgba(140,100,50,0.14) 80px, rgba(140,100,50,0.14) 81px),
          repeating-linear-gradient(88deg, transparent, transparent 130px, rgba(100,70,30,0.10) 130px, rgba(100,70,30,0.10) 131px)
        `,
      }} />

      {/* Floating particles */}
      <ParticleField />

      {/* Sparkles scattered */}
      <div className="pointer-events-none absolute inset-0">
        <Sparkle x="14%" y="10%" delay={0} size={2.5} />
        <Sparkle x="84%" y="16%" delay={1.5} size={2} />
        <Sparkle x="8%" y="58%" delay={2.8} size={3} />
        <Sparkle x="90%" y="52%" delay={0.6} size={2.5} />
        <Sparkle x="48%" y="6%" delay={2} size={2} />
        <Sparkle x="28%" y="88%" delay={3.2} size={2.5} />
        <Sparkle x="74%" y="82%" delay={0.3} size={2} />
        <Sparkle x="60%" y="92%" delay={1.8} size={2} />
        <Sparkle x="20%" y="35%" delay={4} size={2} />
        <Sparkle x="78%" y="38%" delay={2.5} size={2.5} />
      </div>

      {/* Desk items - left side (art/drawing) */}
      <Pencils />
      <SketchbookPage />

      {/* Desk items - right side (gaming/tech) */}
      <GameController />
      <Headphones />
      <MiniKeyboard />
      <StickyNote />

      {/* Subtle retro pixel icons */}
      <div className="pointer-events-none absolute inset-0">
        <PixelHeart x="7%" y="76%" />
        <PixelCoin x="91%" y="70%" />
        <PixelHeart x="89%" y="22%" />
        <PixelCoin x="5%" y="42%" />
      </div>

      {/* Mobile simplified sparkles */}
      <div className="pointer-events-none absolute inset-0 lg:hidden">
        <Sparkle x="12%" y="8%" delay={0} size={2} />
        <Sparkle x="88%" y="10%" delay={1.2} size={2.5} />
        <Sparkle x="50%" y="4%" delay={2.5} size={2} />
        <Sparkle x="30%" y="92%" delay={1.8} size={2} />
        <Sparkle x="70%" y="88%" delay={0.5} size={2.5} />
      </div>

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
