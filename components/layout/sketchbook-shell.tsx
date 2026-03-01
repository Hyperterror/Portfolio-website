"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TABS = [
  { id: "profile", label: "Profile", color: "var(--tab-red)" },
  { id: "projects", label: "Projects", color: "var(--tab-blue)" },
  { id: "skills", label: "Skills", color: "var(--tab-green)" },
  { id: "hackathons", label: "Hackathons", color: "var(--tab-yellow)" },
  { id: "certifications", label: "Certs", color: "var(--tab-purple)" },
  { id: "playground", label: "Play", color: "var(--tab-orange)" },
  { id: "contact", label: "Contact", color: "var(--tab-pink)" },
] as const;

export type TabId = (typeof TABS)[number]["id"];

interface SketchbookShellProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  onClose: () => void;
  children: Record<TabId, ReactNode>;
}

export function SketchbookShell({
  activeTab,
  onTabChange,
  onClose,
  children,
}: SketchbookShellProps) {
  const [direction, setDirection] = useState(0);

  const handleTabChange = (tab: TabId) => {
    const currentIndex = TABS.findIndex((t) => t.id === activeTab);
    const newIndex = TABS.findIndex((t) => t.id === tab);
    setDirection(newIndex > currentIndex ? 1 : -1);
    onTabChange(tab);
  };

  return (
    <motion.div
      className="flex min-h-screen items-start justify-center px-2 py-6 sm:px-4 md:py-10"
      initial={{ opacity: 0, scale: 0.9, rotateZ: 2 }}
      animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
    >
      <div className="relative flex w-full max-w-4xl">
        {/* Tab markers on the right */}
        <div className="absolute -right-1 top-4 z-20 hidden flex-col gap-1 sm:flex md:-right-3">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`relative cursor-pointer rounded-r-lg px-2 py-1.5 text-xs font-serif transition-all md:px-3 md:py-2 md:text-sm
                ${
                  activeTab === tab.id
                    ? "translate-x-1 shadow-md z-10"
                    : "opacity-70 hover:opacity-100 hover:translate-x-0.5"
                }`}
              style={{
                backgroundColor: tab.color,
                color: "#fff",
                borderRadius: "0 8px 8px 0",
                border: `1.5px solid rgba(0,0,0,0.15)`,
                borderLeft: "none",
                textShadow: "0 1px 2px rgba(0,0,0,0.3)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile tab bar */}
        <div className="fixed bottom-0 left-0 right-0 z-50 flex overflow-x-auto px-2 py-2 sm:hidden"
          style={{ background: "rgba(30,25,20,0.95)", backdropFilter: "blur(10px)" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-serif transition-all mx-0.5
                ${activeTab === tab.id ? "shadow-md scale-105" : "opacity-60"}`}
              style={{
                backgroundColor: tab.color,
                color: "#fff",
                textShadow: "0 1px 2px rgba(0,0,0,0.3)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sketchbook body */}
        <div
          className="relative w-full rounded-lg shadow-2xl"
          style={{
            background: "var(--paper)",
            minHeight: "80vh",
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-30 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full font-serif text-sm transition-all hover:scale-110 active:scale-95 md:right-4 md:top-4"
            style={{
              background: "var(--ink)",
              color: "var(--paper)",
              border: "1.5px solid rgba(0,0,0,0.2)",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            }}
            aria-label="Close sketchbook"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>

          {/* Spiral binding */}
          <div className="absolute top-0 left-4 hidden h-full flex-col justify-evenly sm:flex md:left-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="relative"
              >
                <div
                  className="h-4 w-4 rounded-full md:h-5 md:w-5"
                  style={{
                    background: "var(--desk)",
                    border: "2px solid #888",
                    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.3)",
                  }}
                />
                {/* Wire */}
                <div
                  className="absolute -left-1 top-1/2 h-0.5 w-6 -translate-y-1/2 md:-left-2 md:w-8"
                  style={{ background: "#999" }}
                />
              </div>
            ))}
          </div>

          {/* Red margin line */}
          <div
            className="absolute top-0 hidden h-full w-px sm:block"
            style={{ left: "40px", background: "rgba(220, 80, 80, 0.3)" }}
          />

          {/* Page content area */}
          <div className="relative px-4 py-8 pb-20 sm:py-10 sm:pl-14 sm:pr-6 md:pl-16 md:pr-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeTab}
                custom={direction}
                initial={{ x: direction * 60, opacity: 0, rotateZ: direction * 1 }}
                animate={{ x: 0, opacity: 1, rotateZ: 0 }}
                exit={{ x: direction * -60, opacity: 0, rotateZ: direction * -1 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                {children[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Paper lines overlay */}
          <div className="paper-lines pointer-events-none absolute inset-0 rounded-lg opacity-40" />
        </div>
      </div>
    </motion.div>
  );
}
