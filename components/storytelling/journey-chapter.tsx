"use client";

import { ChapterReveal, StaggerChildren, StaggerItem } from "./chapter-reveal";

interface TimelineEntry {
  event: string;
  role: string;
  year: string;
  description: string;
  type: "participant" | "volunteer" | "coordinator";
}

const timelineEntries: TimelineEntry[] = [
  {
    event: "MUJ HackX",
    role: "Participant",
    year: "2024",
    description: "Built a working prototype under extreme time constraints, honing rapid ideation and teamwork.",
    type: "participant",
  },
  {
    event: "IIC 2.0",
    role: "Participant",
    year: "2024",
    description: "Explored innovation-focused problem statements and delivered a pitch-ready demo in 24 hours.",
    type: "participant",
  },
  {
    event: "JIMS Hackverse",
    role: "Participant",
    year: "2024",
    description: "Competed with 100+ teams, focusing on building under pressure with real-world constraints.",
    type: "participant",
  },
  {
    event: "HackJKLU v4.0",
    role: "Volunteer",
    year: "2025",
    description: "Supported event operations, participant coordination, and ensured smooth hackathon logistics.",
    type: "volunteer",
  },
  {
    event: "HackJKLU v5.0",
    role: "Coordinator",
    year: "2025",
    description: "Organized university-level hackathon, managing logistics, mentorship, and participant experience.",
    type: "coordinator",
  },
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
    <section className="relative px-6 py-32 sm:py-40" id="journey">
      <div className="mx-auto max-w-4xl">
        <ChapterReveal>
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-primary">
            Chapter IV
          </span>
        </ChapterReveal>

        <ChapterReveal delay={0.1}>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl" style={{ textWrap: "balance" }}>
            The Journey
          </h2>
        </ChapterReveal>

        <ChapterReveal delay={0.2}>
          <div className="mt-6 h-px w-16 bg-border" />
        </ChapterReveal>

        <ChapterReveal delay={0.3}>
          <p className="mt-8 max-w-2xl font-sans text-lg leading-relaxed text-muted-foreground">
            From participant to coordinator. Every hackathon, every certification,
            every challenge has been a stepping stone in an evolving narrative.
          </p>
        </ChapterReveal>

        {/* Timeline */}
        <div className="mt-16">
          <ChapterReveal>
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
              Hackathons & Leadership
            </h3>
          </ChapterReveal>

          <StaggerChildren className="mt-8 flex flex-col gap-0">
            {timelineEntries.map((entry, i) => (
              <StaggerItem key={entry.event}>
                <div className="group flex gap-6 py-6 border-b border-border last:border-b-0">
                  {/* Year */}
                  <div className="flex w-16 shrink-0 flex-col items-end">
                    <span className="font-mono text-sm text-muted-foreground">
                      {entry.year}
                    </span>
                  </div>

                  {/* Vertical line & dot */}
                  <div className="flex flex-col items-center">
                    <div className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background" />
                    {i < timelineEntries.length - 1 && (
                      <div className="mt-1 h-full w-px bg-border" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <h4 className="font-sans text-base font-semibold text-foreground">
                        {entry.event}
                      </h4>
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                        {entry.role}
                      </span>
                    </div>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-muted-foreground">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>

        {/* Certifications */}
        <div className="mt-24">
          <ChapterReveal>
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
              Certifications & Badges
            </h3>
          </ChapterReveal>

          <StaggerChildren className="mt-8 grid gap-8 sm:grid-cols-2">
            {certGroups.map((group) => (
              <StaggerItem key={group.title}>
                <div className="rounded-lg border border-border bg-card p-6">
                  <h4 className="font-sans text-base font-semibold text-foreground">
                    {group.title}
                  </h4>
                  <ul className="mt-4 flex flex-col gap-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <div className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span className="font-sans text-sm leading-relaxed text-muted-foreground">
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
    </section>
  );
}
