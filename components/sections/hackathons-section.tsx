"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TimelineEntry {
  event: string;
  role: string;
  year: string;
  impact: string;
  type: "participant" | "volunteer" | "coordinator";
}

const entries: TimelineEntry[] = [
  {
    event: "MUJ HackX",
    role: "Participant",
    year: "2024",
    impact:
      "Built a working prototype under extreme time constraints, honing rapid ideation and teamwork.",
    type: "participant",
  },
  {
    event: "IIC 2.0",
    role: "Participant",
    year: "2024",
    impact:
      "Explored innovation-focused problem statements and delivered a pitch-ready demo in 24 hours.",
    type: "participant",
  },
  {
    event: "JIMS Hackverse",
    role: "Participant",
    year: "2024",
    impact:
      "Competed with 100+ teams, focusing on building under pressure with real-world constraints.",
    type: "participant",
  },
  {
    event: "HackJKLU v4.0",
    role: "Volunteer",
    year: "2025",
    impact:
      "Supported event operations, participant coordination, and ensured smooth hackathon logistics.",
    type: "volunteer",
  },
  {
    event: "HackJKLU v5.0",
    role: "Coordinator",
    year: "2025",
    impact:
      "Organized university-level hackathon, managing logistics, mentorship, and participant experience.",
    type: "coordinator",
  },
];

const typeColors: Record<string, string> = {
  participant: "var(--tab-blue)",
  volunteer: "var(--accent)",
  coordinator: "var(--tab-red)",
};

const fadeUp = {
  initial: { y: 15, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export function HackathonsSection() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header with trophy doodle */}
      <div className="flex items-center gap-3">
        <h2
          className="font-sans text-3xl font-bold sm:text-4xl"
          style={{ color: "var(--ink)" }}
        >
          Hackathons & Leadership
        </h2>
      </div>

      {/* Dynamic underline */}
      <svg
        width="280"
        height="8"
        viewBox="0 0 280 8"
        className="-mt-4 opacity-40"
      >
        <path
          d="M0 4 C20 1, 40 7, 70 3 C100 0, 130 6, 160 3 C190 0, 220 7, 250 3 C265 1, 275 5, 280 4"
          stroke="var(--tab-yellow)"
          strokeWidth="2"
          fill="none"
        />
      </svg>

      {/* Trophy doodle */}
      <div className="flex items-center gap-2 -mt-2">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="opacity-50">
          <path d="M8 4 L20 4 L20 14 C20 18 17 22 14 22 C11 22 8 18 8 14 Z" stroke="var(--tab-yellow)" strokeWidth="1.5" fill="none" />
          <path d="M8 6 C5 6 3 8 3 11 C3 14 5 15 8 14" stroke="var(--tab-yellow)" strokeWidth="1" fill="none" />
          <path d="M20 6 C23 6 25 8 25 11 C25 14 23 15 20 14" stroke="var(--tab-yellow)" strokeWidth="1" fill="none" />
          <rect x="12" y="22" width="4" height="3" fill="none" stroke="var(--tab-yellow)" strokeWidth="1" />
          <rect x="10" y="25" width="8" height="2" rx="1" fill="none" stroke="var(--tab-yellow)" strokeWidth="1" />
        </svg>
        <p className="font-serif text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
          Building, volunteering, and leading under time pressure
        </p>
      </div>

      {/* Timeline */}
      <div className="relative flex flex-col gap-0 pl-6 sm:pl-8">
        {/* Timeline line */}
        <div
          className="absolute left-2 top-2 bottom-2 w-px sm:left-3"
          style={{ background: "var(--border)" }}
        />

        {entries.map((entry, i) => (
          <motion.div
            key={entry.event}
            className="relative pb-6 last:pb-0"
            {...fadeUp}
            transition={{ delay: i * 0.1 }}
          >
            {/* Timeline dot */}
            <div
              className="absolute -left-4.5 top-3 h-3 w-3 rounded-full border-2 sm:-left-5"
              style={{
                borderColor: typeColors[entry.type],
                background: "var(--paper)",
              }}
            />

            <Card
              className="ml-2 border-none shadow-sm sm:ml-4"
              style={{
                background: "var(--card)",
                transform: `rotate(${i % 2 === 0 ? -0.5 : 0.5}deg)`,
              }}
            >
              {/* Sticky note tab */}
              <div
                className="absolute -top-2 left-4 h-4 w-12 rounded-sm"
                style={{
                  background: typeColors[entry.type],
                  opacity: 0.6,
                  transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                }}
              />

              <CardContent className="px-4 py-3 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <h4
                    className="font-sans text-base font-bold sm:text-lg"
                    style={{ color: "var(--ink)" }}
                  >
                    {entry.event}
                  </h4>
                  <Badge
                    className="text-primary-foreground font-serif text-[10px] px-2 py-0.5"
                    style={{ background: typeColors[entry.type] }}
                  >
                    {entry.role}
                  </Badge>
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {entry.year}
                  </span>
                </div>
                <p
                  className="mt-1.5 font-serif text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--card-foreground)" }}
                >
                  {entry.impact}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
