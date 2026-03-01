"use client";

import { ChapterReveal, StaggerChildren, StaggerItem } from "./chapter-reveal";

interface SkillGroup {
  title: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "Solidity", "C", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks",
    skills: ["FastAPI", "Next.js", "React", "Redux", "LangChain", "Web3.py", "Node.js", "Streamlit"],
  },
  {
    title: "Cloud & AI",
    skills: ["Google Cloud", "Vertex AI", "Gemini", "RAG", "Llama 3.1", "Prompt Engineering"],
  },
  {
    title: "Blockchain",
    skills: ["Ethereum", "Polygon", "Hardhat", "OpenZeppelin", "Smart Contracts"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "Chroma DB"],
  },
  {
    title: "ML & Data",
    skills: ["scikit-learn", "Pandas", "NumPy", "NLP", "Geospatial Analysis"],
  },
  {
    title: "Security & DevOps",
    skills: ["Nmap", "Kali Linux", "Wireshark", "Docker", "Git", "Linux"],
  },
];

const creativeSkills = [
  "Figma",
  "Procreate",
  "Sketching",
  "UI/UX",
  "Digital Art",
];

export function SkillsChapter() {
  return (
    <section className="relative px-6 py-32 sm:py-40" id="skills">
      <div className="mx-auto max-w-5xl">
        <ChapterReveal>
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-primary">
            Chapter III
          </span>
        </ChapterReveal>

        <ChapterReveal delay={0.1}>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl" style={{ textWrap: "balance" }}>
            The Toolkit
          </h2>
        </ChapterReveal>

        <ChapterReveal delay={0.2}>
          <div className="mt-6 h-px w-16 bg-border" />
        </ChapterReveal>

        <ChapterReveal delay={0.3}>
          <p className="mt-8 max-w-2xl font-sans text-lg leading-relaxed text-muted-foreground">
            Every story needs its tools. These are the languages, frameworks, and
            technologies I reach for when turning ideas into reality.
          </p>
        </ChapterReveal>

        {/* Skills grid */}
        <StaggerChildren className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <StaggerItem key={group.title}>
              <div className="flex flex-col gap-4">
                <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-border bg-card px-3 py-1.5 font-mono text-xs text-card-foreground transition-colors hover:border-primary/30 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Creative & Beyond */}
        <ChapterReveal className="mt-20">
          <div className="rounded-lg border border-border bg-card p-8">
            <h3 className="font-serif text-2xl font-semibold text-foreground">
              Beyond Code
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
              Sketching, digital illustration, and UI/UX explorations.
              Bridging the gap between art and code with tools like Figma and Procreate.
              Also deep into open-world RPGs, competitive FPS, and building game-inspired tools.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {creativeSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-border bg-secondary px-3 py-1.5 font-mono text-xs text-secondary-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </ChapterReveal>
      </div>
    </section>
  );
}
