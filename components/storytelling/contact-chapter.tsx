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
    <div id="contact">
      <ChapterReveal>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: "var(--accent-muted)" }}>
            Epilogue
          </span>
          <svg width="40" height="6" viewBox="0 0 40 6" className="opacity-40">
            <path d="M0 3 C8 0, 16 6, 24 3 C32 0, 36 6, 40 3" stroke="var(--ink-light)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </ChapterReveal>

      <ChapterReveal delay={0.1}>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl" style={{ color: "var(--ink)" }}>
          {"Let's Write the Next Chapter"}
        </h2>
      </ChapterReveal>

      <ChapterReveal delay={0.15}>
        <div className="mt-4 h-px w-16" style={{ background: "var(--accent)" }} />
      </ChapterReveal>

      <ChapterReveal delay={0.2}>
        <p className="mt-6 font-serif text-sm leading-relaxed sm:text-base" style={{ color: "var(--ink-light)" }}>
          Open to internships, research collaborations, security automation, and
          AI/ML projects. If you have a story worth building together,
          I would love to hear from you.
        </p>
      </ChapterReveal>

      {/* Contact links */}
      <ChapterFade delay={0.3}>
        <div className="mt-8 flex flex-col gap-3">
          {[
            { href: "mailto:agarwalishit2006@gmail.com", icon: Mail, label: "Email", detail: "agarwalishit2006@gmail.com" },
            { href: "https://github.com/Hyperterror", icon: Github, label: "GitHub", detail: "@Hyperterror" },
            { href: "https://www.linkedin.com/in/ishit-agarwal-062417320/", icon: Linkedin, label: "LinkedIn", detail: "Ishit Agarwal" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="group flex items-center gap-4 rounded-sm p-4 transition-all"
              style={{
                background: "var(--secondary)",
                border: "1.5px solid rgba(160,130,80,0.12)",
              }}
            >
              <div
                className="flex h-9 w-9 items-center justify-center rounded-sm transition-colors"
                style={{ background: "var(--muted)", color: "var(--accent)" }}
              >
                <link.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-sans text-xs font-medium sm:text-sm" style={{ color: "var(--ink)" }}>
                  {link.label}
                </p>
                <p className="font-mono text-[10px] sm:text-xs" style={{ color: "var(--ink-light)" }}>
                  {link.detail}
                </p>
              </div>
            </a>
          ))}
        </div>
      </ChapterFade>

      {/* Languages */}
      <ChapterReveal delay={0.4}>
        <div
          className="mt-10 rounded-sm p-5"
          style={{
            background: "var(--secondary)",
            border: "1.5px solid rgba(160,130,80,0.12)",
          }}
        >
          <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--accent)" }}>
            Languages I Speak
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {languages.map((lang) => (
              <span
                key={lang}
                className="rounded-sm px-2.5 py-1 font-sans text-xs"
                style={{
                  background: "var(--muted)",
                  color: "var(--ink-light)",
                  border: "1px solid rgba(160,130,80,0.1)",
                }}
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </ChapterReveal>

      {/* Footer */}
      <ChapterFade delay={0.5}>
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <div className="h-px w-20" style={{ background: "rgba(160,130,80,0.2)" }} />
          <p className="font-serif text-xs italic" style={{ color: "var(--ink-light)" }}>
            {"This story is still being written."}
          </p>
          <p className="font-mono text-[10px]" style={{ color: "var(--ink-light)" }}>
            {"Built by Ishit Agarwal"}
          </p>
        </div>
      </ChapterFade>
    </div>
  );
}
