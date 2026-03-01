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
        className="font-serif text-sm"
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
            whileHover={{ scale: 1.03, rotate: i % 2 === 0 ? 1 : -1 }}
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

      {/* Easter egg comment (not visible in UI) */}
      {/* TODO: pressing Ctrl+Shift+C toggles a cyberpunk color theme via state variable */}
    </div>
  );
}
