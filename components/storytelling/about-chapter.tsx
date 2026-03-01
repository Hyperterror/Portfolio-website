"use client";

import { ChapterReveal, ChapterFade } from "./chapter-reveal";
import { Github, Linkedin, MapPin, GraduationCap } from "lucide-react";

const traits = [
  "AI/ML",
  "Blockchain",
  "Cybersecurity",
  "Full-Stack",
  "Artist",
  "Gamer",
];

export function AboutChapter() {
  return (
    <section className="relative px-6 py-32 sm:py-40" id="about">
      <div className="mx-auto max-w-3xl">
        {/* Chapter label */}
        <ChapterReveal>
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-primary">
            Chapter I
          </span>
        </ChapterReveal>

        {/* Title */}
        <ChapterReveal delay={0.1}>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl" style={{ textWrap: "balance" }}>
            The Beginning
          </h2>
        </ChapterReveal>

        {/* Divider */}
        <ChapterReveal delay={0.2}>
          <div className="mt-6 h-px w-16 bg-border" />
        </ChapterReveal>

        {/* Story text */}
        <ChapterReveal delay={0.3}>
          <p className="mt-8 font-sans text-lg leading-relaxed text-muted-foreground">
            I am an undergraduate Computer Science student at JK Lakshmipat University,
            Jaipur. My work lives at the intersection of artificial intelligence,
            blockchain, and cybersecurity -- building systems that are scalable,
            secure, and often creative.
          </p>
        </ChapterReveal>

        <ChapterReveal delay={0.4}>
          <p className="mt-6 font-sans text-lg leading-relaxed text-muted-foreground">
            I thrive in hackathons and technical events where fast-paced building
            meets creative problem solving. Outside of code, I sketch, game, and
            explore the intersection of art and technology.
          </p>
        </ChapterReveal>

        {/* Traits */}
        <ChapterReveal delay={0.5}>
          <div className="mt-10 flex flex-wrap gap-3">
            {traits.map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-border bg-secondary px-4 py-1.5 font-mono text-xs text-secondary-foreground"
              >
                {trait}
              </span>
            ))}
          </div>
        </ChapterReveal>

        {/* Info row */}
        <ChapterReveal delay={0.6}>
          <div className="mt-8 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-sans text-sm">Jaipur, India</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="font-sans text-sm">B.Tech CSE (2024-2028)</span>
            </div>
          </div>
        </ChapterReveal>

        {/* Links */}
        <ChapterFade delay={0.7}>
          <div className="mt-8 flex gap-4">
            <a
              href="https://github.com/Hyperterror"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 font-sans text-sm text-secondary-foreground transition-colors hover:bg-muted"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ishit-agarwal-062417320/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 font-sans text-sm text-secondary-foreground transition-colors hover:bg-muted"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="/resume.pdf"
              download="Ishit_Agarwal_Resume.pdf"
              className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 font-sans text-sm text-secondary-foreground transition-colors hover:bg-muted"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Resume
            </a>
          </div>
        </ChapterFade>
      </div>
    </section>
  );
}
