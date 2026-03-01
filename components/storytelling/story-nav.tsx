"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const chapters = [
  { id: "about", label: "I" },
  { id: "projects", label: "II" },
  { id: "skills", label: "III" },
  { id: "journey", label: "IV" },
  { id: "contact", label: "V" },
];

export function StoryNav() {
  const [activeSection, setActiveSection] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show nav after scrolling past hero
      setVisible(window.scrollY > window.innerHeight * 0.5);

      // Determine active section
      const sections = chapters.map((ch) => {
        const el = document.getElementById(ch.id);
        if (!el) return { id: ch.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: ch.id, top: Math.abs(rect.top - 200) };
      });

      const closest = sections.reduce((a, b) => (a.top < b.top ? a : b));
      setActiveSection(closest.id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          aria-label="Chapter navigation"
        >
          {chapters.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`group flex items-center gap-2 transition-all ${
                activeSection === ch.id ? "opacity-100" : "opacity-40 hover:opacity-70"
              }`}
              aria-label={`Navigate to chapter ${ch.label}`}
            >
              <span
                className={`font-mono text-[10px] tracking-widest transition-colors ${
                  activeSection === ch.id ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {ch.label}
              </span>
              <div
                className={`h-px transition-all ${
                  activeSection === ch.id
                    ? "w-8 bg-primary"
                    : "w-4 bg-muted-foreground group-hover:w-6"
                }`}
              />
            </a>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
