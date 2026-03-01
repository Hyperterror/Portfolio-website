"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Sparkles, Terminal, Gamepad2 } from "lucide-react";

interface PlaygroundCard {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

const cards: PlaygroundCard[] = [
  {
    title: "Security Experiments",
    description:
      "CTF write-ups, Nmap automation scripts, and AI-driven vulnerability analysis experiments. Exploring the boundary between offense and defense.",
    icon: Shield,
    color: "var(--tab-red)",
    bgColor: "var(--highlight-pink)",
  },
  {
    title: "Generative AI Art",
    description:
      "Code-driven sketches and visuals exploring the creative side of machine learning. Prompt-crafted imagery and procedural art experiments.",
    icon: Sparkles,
    color: "var(--tab-blue)",
    bgColor: "var(--highlight-blue)",
  },
  {
    title: "Mini Tools & Scripts",
    description:
      "Small automation utilities and CLI tools. From file organizers to API wrappers and Discord bots — the workshop of everyday productivity.",
    icon: Terminal,
    color: "var(--accent)",
    bgColor: "var(--highlight-green)",
  },
  {
    title: "Now Playing",
    description:
      "Currently deep into open-world RPGs. Status: lost in side quests. Also building game-inspired overlays and companion tools.",
    icon: Gamepad2,
    color: "var(--tab-orange)",
    bgColor: "var(--highlight-yellow)",
  },
];

export function PlaygroundSection() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h2
          className="font-sans text-3xl font-bold sm:text-4xl"
          style={{ color: "var(--ink)" }}
        >
          Playground
        </h2>
        <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-40">
          <path
            d="M0 4 C15 7, 25 1, 35 5 C45 2, 55 6, 60 4"
            stroke="var(--ink)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <p
        className="font-serif text-sm leading-relaxed"
        style={{ color: "var(--muted-foreground)" }}
      >
        The fun, experimental corner. Hover to explore.
      </p>

      {/* 2x2 grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ scale: 1.02, rotate: i % 2 === 0 ? 0.5 : -0.5, y: -2, transition: { duration: 0.3 } }}
          >
            <Card
              className="relative overflow-hidden border-none shadow-sm transition-shadow hover:shadow-md cursor-pointer h-full"
              style={{ background: card.bgColor }}
            >
              {/* Corner decoration */}
              <div
                className="absolute -top-4 -right-4 h-16 w-16 rounded-full opacity-20"
                style={{ background: card.color }}
              />

              <CardHeader className="relative px-4 py-3 pb-1">
                <div className="flex items-center gap-2">
                  <card.icon
                    className="h-5 w-5"
                    style={{ color: card.color }}
                  />
                  <CardTitle
                    className="font-sans text-base font-bold"
                    style={{ color: "var(--ink)" }}
                  >
                    {card.title}
                  </CardTitle>
                </div>
              </CardHeader>

              <CardContent className="relative px-4 pb-4">
                <p
                  className="font-serif text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--ink)", opacity: 0.8 }}
                >
                  {card.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Retro gaming status bar */}
      <motion.div
        className="mt-2 rounded-md p-4"
        style={{ background: "var(--secondary)", border: "1px dashed var(--border)" }}
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-3">
          {/* Pixel hearts */}
          {[1, 2, 3].map((h) => (
            <svg key={h} width="16" height="14" viewBox="0 0 16 14">
              <path d="M8 13 C4 9 0 6 0 3.5 A3.5 3.5 0 0 1 3.5 0 C5 0 6.5 1 8 3 C9.5 1 11 0 12.5 0 A3.5 3.5 0 0 1 16 3.5 C16 6 12 9 8 13Z" fill={h <= 2 ? "var(--tab-red)" : "var(--muted)"} />
            </svg>
          ))}
          <span className="font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>HP 2/3</span>
        </div>
        {/* XP bar */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-bold" style={{ color: "var(--ink)" }}>XP</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full" style={{ background: "var(--muted)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--primary)" }}
              initial={{ width: "0%" }}
              animate={{ width: "72%" }}
              transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
            />
          </div>
          <span className="font-mono text-[10px]" style={{ color: "var(--muted-foreground)" }}>Lvl 3</span>
        </div>
      </motion.div>
    </div>
  );
}
