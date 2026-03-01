"use client";

import { ChapterReveal, StaggerChildren, StaggerItem } from "./chapter-reveal";

interface TimelineEntry {
  event: string;
  role: string;
  year: string;
  description: string;
}

const timelineEntries: TimelineEntry[] = [
  { event: "MUJ HackX", role: "Participant", year: "2024", description: "Built a working prototype under extreme time constraints, honing rapid ideation and teamwork." },
  { event: "IIC 2.0", role: "Participant", year: "2024", description: "Explored innovation-focused problem statements and delivered a pitch-ready demo in 24 hours." },
  { event: "JIMS Hackverse", role: "Participant", year: "2024", description: "Competed with 100+ teams, focusing on building under pressure with real-world constraints." },
  { event: "HackJKLU v4.0", role: "Volunteer", year: "2025", description: "Supported event operations, participant coordination, and ensured smooth hackathon logistics." },
  { event: "HackJKLU v5.0", role: "Coordinator", year: "2025", description: "Organized university-level hackathon, managing logistics, mentorship, and participant experience." },
];

interface CertGroup {
  title: string;
  items: string[];
}

const certGroups: CertGroup[] = [
  {
    title: "Google Cloud Skill Badges",
    items: [
      "Build Real-World AI Applications with Gemini and Imagen",
      "Develop GenAI Apps with Gemini and Streamlit",
      "Explore Generative AI with Vertex AI Gemini API",
      "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
      "Prompt Design in Vertex AI",
    ],
  },
  {
    title: "Professional Certifications",
    items: [
      "Google Cybersecurity Professional Certificate",
      "Ethical Hacking",
      "JavaScript Specialist",
      "DELF A2 French",
    ],
  },
];

export function JourneyChapter() {
  return (
    <div id="journey">
      <ChapterReveal>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: "var(--accent-muted)" }}>
            Chapter IV
          </span>
          <svg width="40" height="6" viewBox="0 0 40 6" className="opacity-40">
            <path d="M0 3 C8 0, 16 6, 24 3 C32 0, 36 6, 40 3" stroke="var(--ink-light)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </ChapterReveal>

      <ChapterReveal delay={0.1}>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl" style={{ color: "var(--ink)" }}>
          The Journey
        </h2>
      </ChapterReveal>

      <ChapterReveal delay={0.15}>
        <div className="mt-4 h-px w-16" style={{ background: "var(--accent)" }} />
      </ChapterReveal>

      <ChapterReveal delay={0.2}>
        <p className="mt-6 font-serif text-sm leading-relaxed sm:text-base" style={{ color: "var(--ink-light)" }}>
          From participant to coordinator. Every hackathon, every certification,
          every challenge has been a stepping stone in an evolving narrative.
        </p>
      </ChapterReveal>

      {/* Timeline */}
      <div className="mt-10">
        <ChapterReveal>
          <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--accent)" }}>
            Hackathons & Leadership
          </h3>
        </ChapterReveal>

        <StaggerChildren className="mt-6 flex flex-col gap-0">
          {timelineEntries.map((entry, i) => (
            <StaggerItem key={entry.event}>
              <div
                className="group flex gap-4 py-4 sm:gap-6"
                style={{ borderBottom: i < timelineEntries.length - 1 ? "1px solid rgba(160,130,80,0.12)" : "none" }}
              >
                <div className="flex w-12 shrink-0 flex-col items-end sm:w-14">
                  <span className="font-mono text-[10px] sm:text-xs" style={{ color: "var(--ink-light)" }}>
                    {entry.year}
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <div
                    className="mt-1 h-2 w-2 rounded-full"
                    style={{ border: "2px solid var(--accent)", background: "var(--paper)" }}
                  />
                  {i < timelineEntries.length - 1 && (
                    <div className="mt-1 h-full w-px" style={{ background: "rgba(160,130,80,0.15)" }} />
                  )}
                </div>

                <div className="flex-1 pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-sans text-sm font-semibold sm:text-base" style={{ color: "var(--ink)" }}>
                      {entry.event}
                    </h4>
                    <span
                      className="rounded-sm px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                      style={{ background: "rgba(200,132,60,0.12)", color: "var(--accent)" }}
                    >
                      {entry.role}
                    </span>
                  </div>
                  <p className="mt-1 font-serif text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ink-light)" }}>
                    {entry.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>

      {/* Certifications */}
      <div className="mt-16">
        <ChapterReveal>
          <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--accent)" }}>
            Certifications & Badges
          </h3>
        </ChapterReveal>

        <StaggerChildren className="mt-6 grid gap-4 sm:grid-cols-2">
          {certGroups.map((group) => (
            <StaggerItem key={group.title}>
              <div
                className="rounded-sm p-5"
                style={{
                  background: "var(--secondary)",
                  border: "1.5px solid rgba(160,130,80,0.12)",
                }}
              >
                <h4 className="font-sans text-sm font-semibold sm:text-base" style={{ color: "var(--ink)" }}>
                  {group.title}
                </h4>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <div className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                      <span className="font-serif text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ink-light)" }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </div>
  );
}
