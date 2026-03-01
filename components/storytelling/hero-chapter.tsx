"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function HeroChapter() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, oklch(0.72 0.14 180 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex max-w-3xl flex-col items-center gap-8 text-center">
        {/* Chapter number */}
        <motion.span
          className="font-mono text-sm tracking-[0.3em] uppercase text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Prologue
        </motion.span>

        {/* Name */}
        <motion.h1
          className="font-serif text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ textWrap: "balance" }}
        >
          Ishit Agarwal
        </motion.h1>

        {/* Thin line divider */}
        <motion.div
          className="h-px w-24 bg-primary"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        {/* Tagline */}
        <motion.p
          className="max-w-lg font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{ textWrap: "balance" }}
        >
          A story told through code, curiosity, and creation. From AI systems to
          blockchain protocols, from hackathon floors to sketchbook pages.
        </motion.p>

        {/* Scroll indicator */}
        <motion.div
          className="mt-12 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
            Scroll to begin
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
