"use client";

import { ChapterReveal, ChapterFade } from "./chapter-reveal";
import { Github, Linkedin, MapPin, GraduationCap, Heart } from "lucide-react";

const traits = [
  "AI/ML",
  "Blockchain & Smart Contracts",
  "Cybersecurity & Nmap",
  "Full-Stack (FastAPI + Next.js)",
  "Artist & Gamer",
];

export function AboutChapter() {
  return (
    <div className="flex flex-col gap-8" id="about">
      {/* Chapter label */}
      <ChapterReveal>
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-[10px] tracking-[0.3em] uppercase"
            style={{ color: "var(--accent-muted)" }}
          >
            Chapter I
          </span>
          <svg width="40" height="6" viewBox="0 0 40 6" className="opacity-40">
            <path d="M0 3 C8 0, 16 6, 24 3 C32 0, 36 6, 40 3" stroke="var(--ink-light)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </ChapterReveal>

      <ChapterReveal delay={0.1}>
        <h2 className="font-serif text-3xl font-bold sm:text-4xl" style={{ color: "var(--ink)" }}>
          The Beginning
        </h2>
      </ChapterReveal>

      <ChapterReveal delay={0.15}>
        <div className="h-px w-16" style={{ background: "var(--accent)" }} />
      </ChapterReveal>

      {/* Avatar + Info */}
      <div className="flex flex-col gap-8 md:flex-row">
        <ChapterReveal delay={0.2}>
          <div className="flex shrink-0 flex-col items-center gap-3">
            <div className="relative">
              <div
                className="flex h-32 w-32 items-center justify-center overflow-hidden sm:h-40 sm:w-40"
                style={{
                  border: "2.5px solid var(--ink)",
                  borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
                  background: "var(--secondary)",
                }}
              >
                <span className="font-sans text-4xl font-bold" style={{ color: "var(--ink)" }}>
                  IA
                </span>
              </div>
              {/* Doodle decorations */}
              <svg className="absolute -top-2 -left-2 opacity-40" width="18" height="18" viewBox="0 0 18 18">
                <text x="0" y="14" fontFamily="monospace" fontSize="14" fill="var(--accent)">{"{"}</text>
              </svg>
              <svg className="absolute -top-2 -right-2 opacity-40" width="18" height="18" viewBox="0 0 18 18">
                <text x="2" y="14" fontFamily="monospace" fontSize="14" fill="var(--accent)">{"}"}</text>
              </svg>
            </div>
          </div>
        </ChapterReveal>

        <div className="flex flex-1 flex-col gap-4">
          <ChapterReveal delay={0.25}>
            <h3 className="font-sans text-2xl font-bold sm:text-3xl" style={{ color: "var(--ink)" }}>
              Ishit Agarwal
            </h3>
          </ChapterReveal>

          <ChapterReveal delay={0.3}>
            <p className="font-serif text-sm leading-relaxed sm:text-base" style={{ color: "var(--ink-light)" }}>
              I am an undergraduate Computer Science student at JK Lakshmipat University,
              Jaipur. My work lives at the intersection of artificial intelligence,
              blockchain, and cybersecurity -- building systems that are scalable,
              secure, and often creative.
            </p>
          </ChapterReveal>

          <ChapterReveal delay={0.35}>
            <p className="font-serif text-sm leading-relaxed sm:text-base" style={{ color: "var(--ink-light)" }}>
              I thrive in hackathons and technical events where fast-paced building
              meets creative problem solving. Outside of code, I sketch, game, and
              explore the intersection of art and technology.
            </p>
          </ChapterReveal>
        </div>
      </div>

      {/* Traits */}
      <ChapterReveal delay={0.4}>
        <div className="flex flex-wrap gap-2">
          {traits.map((trait) => (
            <span
              key={trait}
              className="hand-drawn-border px-3 py-1 font-serif text-xs sm:text-sm"
              style={{
                background: "var(--secondary)",
                color: "var(--ink-light)",
                border: "1.5px solid rgba(160,130,80,0.2)",
              }}
            >
              {trait}
            </span>
          ))}
        </div>
      </ChapterReveal>

      {/* Info row */}
      <ChapterReveal delay={0.45}>
        <div className="flex flex-wrap gap-4">
          {[
            { icon: MapPin, label: "Jaipur, India" },
            { icon: GraduationCap, label: "B.Tech CSE (2024-2028)" },
            { icon: Heart, label: "Open source, CTFs, hackathons" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-1.5">
              <stat.icon className="h-4 w-4" style={{ color: "var(--accent)" }} />
              <span className="font-serif text-xs sm:text-sm" style={{ color: "var(--ink-light)" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </ChapterReveal>

      {/* Links */}
      <ChapterFade delay={0.5}>
        <div className="flex flex-wrap gap-3">
          {[
            { href: "https://github.com/Hyperterror", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/ishit-agarwal-062417320/", icon: Linkedin, label: "LinkedIn" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hand-drawn-border flex items-center gap-2 px-4 py-2 font-serif text-xs transition-all hover:opacity-80 sm:text-sm"
              style={{
                background: "var(--ink)",
                color: "var(--paper)",
                border: "1.5px solid var(--ink)",
              }}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download="Ishit_Agarwal_Resume.pdf"
            className="hand-drawn-border flex items-center gap-2 px-4 py-2 font-serif text-xs transition-all hover:opacity-80 sm:text-sm"
            style={{
              background: "var(--secondary)",
              color: "var(--ink)",
              border: "1.5px solid rgba(160,130,80,0.3)",
            }}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Resume
          </a>
        </div>
      </ChapterFade>
    </div>
  );
}
