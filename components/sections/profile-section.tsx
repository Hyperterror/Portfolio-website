"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, MapPin, GraduationCap, Heart } from "lucide-react";

const identityChips = [
  "AI/ML",
  "Blockchain & Smart Contracts",
  "Cybersecurity & Nmap",
  "Full-Stack (FastAPI + Next.js)",
  "Artist & Gamer",
];

const stats = [
  { icon: MapPin, label: "Jaipur, India" },
  { icon: GraduationCap, label: "B.Tech CSE (2024-2028)" },
  { icon: Heart, label: "Open source, CTFs, hackathons" },
];

const fadeUp = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function ProfileSection() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header doodle */}
      <motion.div
        className="mb-2 flex items-center gap-3"
        {...fadeUp}
        transition={{ delay: 0.1 }}
      >
        <h2 className="font-sans text-3xl font-bold text-ink sm:text-4xl" style={{ color: "var(--ink)" }}>
          Profile
        </h2>
        <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-40">
          <path
            d="M0 4 C10 1, 20 7, 30 4 C40 1, 50 7, 60 4"
            stroke="var(--ink)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </motion.div>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Avatar side */}
        <motion.div
          className="flex shrink-0 flex-col items-center gap-4"
          {...fadeUp}
          transition={{ delay: 0.2 }}
        >
          {/* Avatar with hand-drawn frame */}
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <motion.div
              className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full sm:h-44 sm:w-44"
              style={{
                border: "3px solid var(--ink)",
                borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px",
                background: "var(--secondary)",
              }}
              whileHover={{ borderRadius: "50%" }}
              transition={{ duration: 0.3 }}
            >
              <motion.span 
                className="font-sans text-5xl font-bold" 
                style={{ color: "var(--ink)" }}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                IA
              </motion.span>
            </motion.div>
            {/* Doodles around avatar */}
            <svg className="absolute -top-3 -left-3 opacity-50" width="24" height="24" viewBox="0 0 24 24">
              <text x="0" y="18" fontFamily="monospace" fontSize="16" fill="var(--primary)">{"{"}</text>
            </svg>
            <svg className="absolute -top-3 -right-3 opacity-50" width="24" height="24" viewBox="0 0 24 24">
              <text x="2" y="18" fontFamily="monospace" fontSize="16" fill="var(--primary)">{"}"}</text>
            </svg>
            {/* Shield */}
            <svg className="absolute -bottom-1 -left-4 opacity-40" width="20" height="22" viewBox="0 0 20 22">
              <path
                d="M10 1 L19 5 L19 12 C19 17 10 21 10 21 C10 21 1 17 1 12 L1 5 Z"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.5"
              />
            </svg>
            {/* Controller */}
            <svg className="absolute -right-4 -bottom-1 opacity-40" width="22" height="16" viewBox="0 0 22 16">
              <path
                d="M3 7 C3 3 5 1 11 1 C17 1 19 3 19 7 C19 12 17 15 14 15 L12 11 L10 11 L8 15 C5 15 3 12 3 7Z"
                fill="none"
                stroke="var(--tab-orange)"
                strokeWidth="1"
              />
            </svg>
            {/* Stars */}
            {[
              { x: -8, y: 20, size: 6 },
              { x: 42, y: -8, size: 5 },
              { x: 48, y: 30, size: 4 },
            ].map((star, i) => (
              <motion.svg
                key={i}
                className="absolute opacity-30"
                style={{ left: `${star.x}px`, top: `${star.y}px` }}
                width={star.size * 3}
                height={star.size * 3}
                viewBox="0 0 12 12"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  delay: 0.5 + i * 0.1, 
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                whileHover={{ 
                  scale: 1.3, 
                  rotate: 180,
                  opacity: 0.6
                }}
              >
                <path
                  d="M6 1 L7.5 4.5 L11 5 L8.5 7.5 L9 11 L6 9.5 L3 11 L3.5 7.5 L1 5 L4.5 4.5 Z"
                  fill="var(--highlight-yellow)"
                  stroke="none"
                />
              </motion.svg>
            ))}
          </motion.div>
        </motion.div>

        {/* Info side */}
        <div className="flex flex-1 flex-col gap-4">
          <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
            <h3
              className="font-sans text-3xl font-bold sm:text-4xl"
              style={{ color: "var(--ink)" }}
            >
              Ishit Agarwal
            </h3>
            <p
              className="mt-1 font-serif text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--muted-foreground)" }}
            >
              Undergraduate CS student specializing in AI/ML, blockchain, and
              cybersecurity — building scalable, secure systems and creative
              tools.
            </p>
          </motion.div>

          <motion.p
            className="font-serif text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--card-foreground)" }}
            {...fadeUp}
            transition={{ delay: 0.4 }}
          >
            Currently pursuing B.Tech in Computer Science at JK Lakshmipat
            University, Jaipur (2024-2028). My work spans distributed systems,
            security automation, and AI-driven applications. I thrive in
            hackathons and technical events, where fast-paced building meets
            creative problem solving. Outside of code, I sketch, game, and
            explore the intersection of art and technology.
          </motion.p>

          {/* Identity chips */}
          <motion.div
            className="flex flex-wrap gap-2"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            {...fadeUp}
            transition={{ delay: 0.5 }}
          >
            {identityChips.map((chip, i) => (
              <motion.div
                key={chip}
                variants={fadeUp}
                whileHover={{ scale: 1.1, rotate: i % 2 === 0 ? 2 : -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Badge
                  variant="secondary"
                  className="hand-drawn-border bg-secondary px-3 py-1 font-serif text-xs text-secondary-foreground sm:text-sm cursor-pointer"
                >
                  {chip}
                </Badge>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            className="mt-2 flex flex-wrap gap-4"
            {...fadeUp}
            transition={{ delay: 0.6 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-1.5">
                <stat.icon
                  className="h-4 w-4"
                  style={{ color: "var(--primary)" }}
                />
                <span
                  className="font-serif text-xs sm:text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Links */}
          <motion.div
            className="mt-3 flex flex-wrap gap-3"
            {...fadeUp}
            transition={{ delay: 0.7 }}
          >
            <Button
              asChild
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
              variant="secondary"
              size="sm"
              className="hand-drawn-border font-serif"
            >
              <a
                href="/resume.pdf"
                download="Ishit_Agarwal_Resume.pdf"
              >
                <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Resume
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
