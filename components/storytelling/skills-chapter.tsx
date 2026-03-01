"use client";

import { ChapterReveal, StaggerChildren, StaggerItem } from "./chapter-reveal";

interface SkillGroup {
  title: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  { title: "Languages", skills: ["Python", "JavaScript", "TypeScript", "Solidity", "C", "SQL", "HTML5", "CSS3"] },
  { title: "Frameworks", skills: ["FastAPI", "Next.js", "React", "Redux", "LangChain", "Web3.py", "Node.js", "Streamlit"] },
  { title: "Cloud & AI", skills: ["Google Cloud", "Vertex AI", "Gemini", "RAG", "Llama 3.1", "Prompt Engineering"] },
  { title: "Blockchain", skills: ["Ethereum", "Polygon", "Hardhat", "OpenZeppelin", "Smart Contracts"] },
  { title: "Databases", skills: ["MongoDB", "MySQL", "Chroma DB"] },
  { title: "ML & Data", skills: ["scikit-learn", "Pandas", "NumPy", "NLP", "Geospatial Analysis"] },
  { title: "Security & DevOps", skills: ["Nmap", "Kali Linux", "Wireshark", "Docker", "Git", "Linux"] },
];

const creativeSkills = ["Figma", "Procreate", "Sketching", "UI/UX", "Digital Art"];

export function SkillsChapter() {
  return (
    <div id="skills">
      <ChapterReveal>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: "var(--accent-muted)" }}>
            Chapter III
          </span>
          <svg width="40" height="6" viewBox="0 0 40 6" className="opacity-40">
            <path d="M0 3 C8 0, 16 6, 24 3 C32 0, 36 6, 40 3" stroke="var(--ink-light)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </ChapterReveal>

      <ChapterReveal delay={0.1}>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl" style={{ color: "var(--ink)" }}>
          The Toolkit
        </h2>
      </ChapterReveal>

      <ChapterReveal delay={0.15}>
        <div className="mt-4 h-px w-16" style={{ background: "var(--accent)" }} />
      </ChapterReveal>

      <ChapterReveal delay={0.2}>
        <p className="mt-6 font-serif text-sm leading-relaxed sm:text-base" style={{ color: "var(--ink-light)" }}>
          Every story needs its tools. These are the languages, frameworks, and
          technologies I reach for when turning ideas into reality.
        </p>
      </ChapterReveal>

      {/* Skills grid */}
      <StaggerChildren className="mt-10 grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <StaggerItem key={group.title}>
            <div className="flex flex-col gap-3">
              <h3
                className="font-mono text-[10px] tracking-[0.2em] uppercase"
                style={{ color: "var(--accent)" }}
              >
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-sm px-2.5 py-1 font-mono text-[10px] transition-colors sm:text-xs"
                    style={{
                      background: "var(--secondary)",
                      color: "var(--ink-light)",
                      border: "1px solid rgba(160,130,80,0.15)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerChildren>

      {/* Creative section */}
      <ChapterReveal className="mt-12">
        <div
          className="rounded-sm p-5 sm:p-6"
          style={{
            background: "var(--secondary)",
            border: "1.5px solid rgba(160,130,80,0.15)",
          }}
        >
          <h3 className="font-serif text-xl font-semibold sm:text-2xl" style={{ color: "var(--ink)" }}>
            Beyond Code
          </h3>
          <p className="mt-2 font-serif text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ink-light)" }}>
            Sketching, digital illustration, and UI/UX explorations.
            Bridging the gap between art and code with tools like Figma and Procreate.
            Also deep into open-world RPGs, competitive FPS, and building game-inspired tools.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {creativeSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-sm px-2.5 py-1 font-mono text-[10px] sm:text-xs"
                style={{
                  background: "var(--muted)",
                  color: "var(--ink-light)",
                  border: "1px solid rgba(160,130,80,0.1)",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </ChapterReveal>
    </div>
  );
}
