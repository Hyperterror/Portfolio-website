"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SkillGroup {
  title: string;
  skills: { name: string; level: "Core" | "Advanced" | "Exploring" }[];
}

const techSkills: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      { name: "Python", level: "Core" },
      { name: "JavaScript", level: "Core" },
      { name: "TypeScript", level: "Core" },
      { name: "Solidity", level: "Advanced" },
      { name: "C", level: "Advanced" },
      { name: "SQL", level: "Core" },
      { name: "HTML5", level: "Core" },
      { name: "CSS3", level: "Core" },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      { name: "FastAPI", level: "Core" },
      { name: "Next.js", level: "Core" },
      { name: "React", level: "Core" },
      { name: "Redux", level: "Advanced" },
      { name: "LangChain", level: "Advanced" },
      { name: "Web3.py", level: "Advanced" },
      { name: "Node.js", level: "Core" },
      { name: "Streamlit", level: "Exploring" },
    ],
  },
  {
    title: "Cloud & AI",
    skills: [
      { name: "Google Cloud", level: "Advanced" },
      { name: "Vertex AI", level: "Advanced" },
      { name: "Gemini", level: "Exploring" },
      { name: "RAG", level: "Advanced" },
      { name: "Llama 3.1", level: "Advanced" },
      { name: "Prompt Engineering", level: "Core" },
    ],
  },
  {
    title: "Blockchain",
    skills: [
      { name: "Ethereum", level: "Core" },
      { name: "Polygon", level: "Advanced" },
      { name: "Hardhat", level: "Advanced" },
      { name: "OpenZeppelin", level: "Advanced" },
      { name: "Smart Contracts", level: "Core" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", level: "Core" },
      { name: "MySQL", level: "Advanced" },
      { name: "Chroma DB", level: "Advanced" },
    ],
  },
  {
    title: "ML & Data",
    skills: [
      { name: "scikit-learn", level: "Advanced" },
      { name: "Pandas", level: "Core" },
      { name: "NumPy", level: "Core" },
      { name: "NLP", level: "Exploring" },
      { name: "Geospatial Analysis", level: "Exploring" },
    ],
  },
  {
    title: "Security & DevOps",
    skills: [
      { name: "Nmap", level: "Core" },
      { name: "Kali Linux", level: "Advanced" },
      { name: "Wireshark", level: "Advanced" },
      { name: "Docker", level: "Advanced" },
      { name: "Git", level: "Core" },
      { name: "Linux", level: "Core" },
    ],
  },
];

const levelColors: Record<string, string> = {
  Core: "var(--accent)",
  Advanced: "var(--primary)",
  Exploring: "var(--tab-orange)",
};

const fadeUp = {
  initial: { y: 15, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export function SkillsSection() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h2
          className="font-sans text-3xl font-bold sm:text-4xl"
          style={{ color: "var(--ink)" }}
        >
          Skills
        </h2>
        <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-40">
          <path
            d="M0 4 C15 1, 25 7, 35 3 C45 0, 55 6, 60 4"
            stroke="var(--ink)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Tech Skills */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center gap-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="opacity-60"
            >
              <rect
                x="2"
                y="4"
                width="16"
                height="12"
                rx="1"
                stroke="var(--ink)"
                strokeWidth="1.5"
                fill="none"
              />
              <path d="M7 9 L5 11 L7 13" stroke="var(--primary)" strokeWidth="1.5" fill="none" />
              <path d="M13 9 L15 11 L13 13" stroke="var(--primary)" strokeWidth="1.5" fill="none" />
            </svg>
            <h3
              className="font-sans text-xl font-semibold"
              style={{ color: "var(--ink)" }}
            >
              Tech Skills
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {techSkills.map((group, i) => (
              <motion.div
                key={group.title}
                {...fadeUp}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="border-none bg-secondary/40 shadow-sm">
                  <CardHeader className="px-4 py-2.5 pb-1">
                    <CardTitle
                      className="font-serif text-sm font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      {group.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-1"
                        >
                          <Badge
                            variant="outline"
                            className="border-border bg-card px-2 py-0.5 font-mono text-[10px] text-card-foreground"
                          >
                            {skill.name}
                          </Badge>
                          <span
                            className="rounded-full px-1.5 py-0.5 text-[8px] font-bold text-primary-foreground"
                            style={{
                              background: levelColors[skill.level],
                              fontSize: "8px",
                            }}
                          >
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hand-drawn divider */}
        <div className="hidden items-center lg:flex">
          <svg
            width="4"
            height="400"
            viewBox="0 0 4 400"
            preserveAspectRatio="none"
            className="opacity-30"
          >
            <path
              d="M2 0 C0 50, 4 100, 2 150 C0 200, 4 250, 2 300 C0 350, 4 380, 2 400"
              stroke="var(--ink)"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>

        {/* Creative & Gaming */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center gap-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="opacity-60"
            >
              <path
                d="M10 2 L2 18 L18 18 Z"
                stroke="var(--tab-orange)"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="10" cy="12" r="3" stroke="var(--tab-orange)" strokeWidth="1" fill="none" />
            </svg>
            <h3
              className="font-sans text-xl font-semibold"
              style={{ color: "var(--ink)" }}
            >
              Creative & Gaming
            </h3>
          </div>

          <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
            <Card className="border-none bg-secondary/40 shadow-sm">
              <CardHeader className="px-4 py-3 pb-1">
                <CardTitle
                  className="font-serif text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  Art & Design
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <p
                  className="mb-2 font-serif text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  Sketching, digital illustration, and UI/UX explorations.
                  Tools include Figma and Procreate for design work, with a
                  focus on bridging art and code.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Figma", "Procreate", "Sketching", "UI/UX", "Digital Art"].map(
                    (tool) => (
                      <Badge
                        key={tool}
                        variant="outline"
                        className="border-border bg-card px-2 py-0.5 font-serif text-[10px] text-card-foreground"
                      >
                        {tool}
                      </Badge>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
            <Card className="border-none bg-secondary/40 shadow-sm">
              <CardHeader className="px-4 py-3 pb-1">
                <CardTitle
                  className="font-serif text-sm font-semibold"
                  style={{ color: "var(--ink)" }}
                >
                  Gaming
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 px-4 pb-3">
                {[
                  {
                    label: "Now Playing",
                    desc: "Exploring open-world RPGs and competitive FPS titles",
                  },
                  {
                    label: "Favourite Genres",
                    desc: "RPG, Strategy, FPS, Indie",
                  },
                  {
                    label: "Game-Inspired Builds",
                    desc: "Discord bots, game overlays, and automation tools",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-md p-2"
                    style={{ background: "var(--card)" }}
                  >
                    <p
                      className="font-sans text-xs font-semibold"
                      style={{ color: "var(--ink)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="font-serif text-xs"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
