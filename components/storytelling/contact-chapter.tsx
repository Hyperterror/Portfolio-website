"use client";

import { ChapterReveal, ChapterFade } from "./chapter-reveal";
import { Github, Linkedin, Mail } from "lucide-react";

const languages = [
  "English",
  "Hindi",
  "French (Intermediate)",
  "German (Basic)",
  "Japanese (Basic)",
];

export function ContactChapter() {
  return (
    <section className="relative px-6 py-32 sm:py-40" id="contact">
      <div className="mx-auto max-w-3xl">
        <ChapterReveal>
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-primary">
            Epilogue
          </span>
        </ChapterReveal>

        <ChapterReveal delay={0.1}>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl" style={{ textWrap: "balance" }}>
            {"Let's Write the Next Chapter"}
          </h2>
        </ChapterReveal>

        <ChapterReveal delay={0.2}>
          <div className="mt-6 h-px w-16 bg-border" />
        </ChapterReveal>

        <ChapterReveal delay={0.3}>
          <p className="mt-8 font-sans text-lg leading-relaxed text-muted-foreground">
            Open to internships, research collaborations, security automation, and
            AI/ML projects. If you have a story worth building together,
            I would love to hear from you.
          </p>
        </ChapterReveal>

        {/* Contact links */}
        <ChapterFade delay={0.4}>
          <div className="mt-10 flex flex-col gap-4">
            <a
              href="mailto:agarwalishit2006@gmail.com"
              className="group flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/30 hover:bg-secondary"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-foreground">Email</p>
                <p className="font-mono text-sm text-muted-foreground">agarwalishit2006@gmail.com</p>
              </div>
            </a>

            <a
              href="https://github.com/Hyperterror"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/30 hover:bg-secondary"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-foreground">GitHub</p>
                <p className="font-mono text-sm text-muted-foreground">@Hyperterror</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/ishit-agarwal-062417320/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-all hover:border-primary/30 hover:bg-secondary"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-foreground">LinkedIn</p>
                <p className="font-mono text-sm text-muted-foreground">Ishit Agarwal</p>
              </div>
            </a>
          </div>
        </ChapterFade>

        {/* Languages */}
        <ChapterReveal delay={0.5}>
          <div className="mt-12 rounded-lg border border-border bg-card p-6">
            <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
              Languages I Speak
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded border border-border bg-secondary px-3 py-1.5 font-sans text-xs text-secondary-foreground"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </ChapterReveal>

        {/* Footer */}
        <ChapterFade delay={0.6}>
          <div className="mt-20 flex flex-col items-center gap-4 text-center">
            <div className="h-px w-24 bg-border" />
            <p className="font-serif text-sm italic text-muted-foreground">
              {"This story is still being written."}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {"Built by Ishit Agarwal"}
            </p>
          </div>
        </ChapterFade>
      </div>
    </section>
  );
}
