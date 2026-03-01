"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, Linkedin, Mail } from "lucide-react";

const fadeUp = {
  initial: { y: 15, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h2
          className="font-sans text-3xl font-bold sm:text-4xl"
          style={{ color: "var(--ink)" }}
        >
          Contact
        </h2>
        <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-40">
          <path
            d="M0 4 C10 7, 20 1, 30 5 C40 2, 50 6, 60 4"
            stroke="var(--ink)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      {/* Torn page effect container */}
      <motion.div
        className="relative rounded-md"
        style={{
          background: "var(--card)",
          border: "1px dashed var(--border)",
        }}
        {...fadeUp}
        transition={{ delay: 0.1 }}
      >
        {/* Tape at top */}
        <div
          className="absolute -top-3 left-1/4 h-5 w-20 rounded-sm"
          style={{
            background: "var(--tape)",
            opacity: 0.6,
            transform: "rotate(-2deg)",
          }}
        />
        <div
          className="absolute -top-3 right-1/4 h-5 w-16 rounded-sm"
          style={{
            background: "var(--highlight-pink)",
            opacity: 0.5,
            transform: "rotate(3deg)",
          }}
        />

        {/* Paper lines */}
        <div className="paper-lines pointer-events-none absolute inset-0 rounded-md opacity-20" />

        <div className="relative px-5 py-8 sm:px-8">
          {!submitted ? (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex flex-1 flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="font-serif text-sm"
                    style={{ color: "var(--ink)" }}
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    className="hand-drawn-border bg-paper font-serif"
                    style={{
                      background: "var(--paper)",
                      color: "var(--ink)",
                    }}
                    required
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="font-serif text-sm"
                    style={{ color: "var(--ink)" }}
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="hand-drawn-border bg-paper font-serif"
                    style={{
                      background: "var(--paper)",
                      color: "var(--ink)",
                    }}
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="font-serif text-sm"
                  style={{ color: "var(--ink)" }}
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="What would you like to discuss?"
                  rows={4}
                  className="hand-drawn-border bg-paper font-serif"
                  style={{
                    background: "var(--paper)",
                    color: "var(--ink)",
                  }}
                  required
                />
              </div>
              <Button
                type="submit"
                className="hand-drawn-border w-full font-serif sm:w-auto sm:self-start"
              >
                Send Message
              </Button>
            </form>
          ) : (
            <motion.div
              className="flex flex-col items-center gap-3 py-8"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
              >
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M15 24 L21 30 L33 18"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p
                className="font-sans text-xl font-bold"
                style={{ color: "var(--ink)" }}
              >
                Thanks for reaching out!
              </p>
              <p
                className="font-serif text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                {"I'll get back to you soon."}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 font-serif"
                onClick={() => setSubmitted(false)}
              >
                Send another message
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Social links */}
      <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hand-drawn-border font-serif"
          >
            <a
              href="https://github.com/Hyperterror"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hand-drawn-border font-serif"
          >
            <a
              href="https://www.linkedin.com/in/ishit-agarwal-062417320/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hand-drawn-border font-serif"
          >
            <a href="mailto:agarwalishit2006@gmail.com">
              <Mail className="mr-2 h-4 w-4" />
              Email
            </a>
          </Button>
        </div>

        {/* Hand-drawn underline */}
        <svg
          width="220"
          height="4"
          viewBox="0 0 220 4"
          className="mt-1 opacity-30"
        >
          <path
            d="M0 2 C30 0, 60 4, 100 2 C140 0, 180 3, 220 2"
            stroke="var(--ink)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </motion.div>

      {/* Friendly message */}
      <motion.p
        className="font-serif text-sm italic"
        style={{ color: "var(--muted-foreground)" }}
        {...fadeUp}
        transition={{ delay: 0.3 }}
      >
        Open to internships, research collaborations, security automation and
        AI/ML projects.
      </motion.p>

      {/* Languages sticky note */}
      <motion.div
        className="self-start rounded-md p-4 shadow-sm"
        style={{
          background: "var(--highlight-yellow)",
          transform: "rotate(1.5deg)",
        }}
        {...fadeUp}
        transition={{ delay: 0.4 }}
      >
        <p
          className="mb-2 font-sans text-sm font-semibold"
          style={{ color: "var(--ink)" }}
        >
          Languages I speak
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
            "English",
            "Hindi",
            "French (Intermediate)",
            "German (Basic)",
            "Japanese (Basic)",
          ].map((lang) => (
            <Badge
              key={lang}
              variant="outline"
              className="border-border font-serif text-[10px] sm:text-xs"
              style={{
                background: "var(--paper)",
                color: "var(--ink)",
              }}
            >
              {lang}
            </Badge>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
