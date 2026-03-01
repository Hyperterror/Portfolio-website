"use client";

import { useState, useEffect, type ReactNode } from "react";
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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const currentIndex = TABS.findIndex((t) => t.id === activeTab);
      
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % TABS.length;
        handleTabChange(TABS[nextIndex].id);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + TABS.length) % TABS.length;
        handleTabChange(TABS[prevIndex].id);
      } else if (e.key === "Escape") {
        onClose();
      } else if (e.key >= "1" && e.key <= "7") {
        const index = parseInt(e.key) - 1;
        if (index < TABS.length) {
          handleTabChange(TABS[index].id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [activeTab, onClose]);

  return (
    <motion.div
      className="flex min-h-screen items-start justify-center px-2 py-6 sm:px-4 md:py-10"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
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
                border: "1.5px solid rgba(0,0,0,0.15)",
                borderLeft: "none",
                textShadow: "0 1px 2px rgba(0,0,0,0.3)",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Mobile tab bar */}
        <div
          className="fixed bottom-0 left-0 right-0 z-50 flex overflow-x-auto px-2 py-2 sm:hidden"
          style={{
            background: "rgba(26,18,12,0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`mx-0.5 shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-serif transition-all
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
          className="relative w-full rounded-lg"
          style={{
            background:
              "linear-gradient(165deg, #f5eed8 0%, #efe5cc 50%, #eadfc5 100%)",
            minHeight: "80vh",
            boxShadow:
              "0 25px 70px rgba(0,0,0,0.45), 0 0 0 1px rgba(160,130,80,0.12), inset 0 1px 0 rgba(255,255,255,0.15)",
          }}
        >
          {/* Spiral binding */}
          <div className="absolute top-0 left-4 hidden h-full flex-col justify-evenly sm:flex md:left-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="relative">
                <div
                  className="h-4 w-4 rounded-full md:h-5 md:w-5"
                  style={{
                    background: "var(--desk)",
                    border: "2px solid rgba(140,120,90,0.6)",
                    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.35)",
                  }}
                />
                <div
                  className="absolute -left-1 top-1/2 h-0.5 w-6 -translate-y-1/2 md:-left-2 md:w-8"
                  style={{ background: "rgba(140,120,90,0.45)" }}
                />
              </div>
            ))}
          </div>

          {/* Red margin line */}
          <div
            className="absolute top-0 hidden h-full w-px sm:block"
            style={{ left: "40px", background: "rgba(200, 80, 80, 0.18)" }}
          />

          {/* Margin doodles - tiny hand-drawn icons */}
          <div className="pointer-events-none absolute top-0 left-0 hidden h-full sm:block">
            {/* Small star doodle */}
            <svg
              className="absolute opacity-[0.10]"
              style={{ left: "14px", top: "15%" }}
              width="14"
              height="14"
              viewBox="0 0 14 14"
            >
              <polygon
                points="7,1 8.5,5 13,5.5 9.5,8.5 10.5,13 7,10.5 3.5,13 4.5,8.5 1,5.5 5.5,5"
                fill="none"
                stroke="#a09070"
                strokeWidth="0.8"
              />
            </svg>
            {/* Small arrow doodle */}
            <svg
              className="absolute opacity-[0.10]"
              style={{ left: "12px", top: "40%" }}
              width="16"
              height="10"
              viewBox="0 0 16 10"
            >
              <path
                d="M1 5 L12 5 M9 2 L12 5 L9 8"
                fill="none"
                stroke="#a09070"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>
            {/* Small code brackets */}
            <svg
              className="absolute opacity-[0.10]"
              style={{ left: "14px", top: "65%" }}
              width="14"
              height="14"
              viewBox="0 0 14 14"
            >
              <path
                d="M4 1 L1 7 L4 13"
                fill="none"
                stroke="#a09070"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
              <path
                d="M10 1 L13 7 L10 13"
                fill="none"
                stroke="#a09070"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>
            {/* Small heart */}
            <svg
              className="absolute opacity-[0.10]"
              style={{ left: "13px", top: "85%" }}
              width="12"
              height="11"
              viewBox="0 0 12 11"
            >
              <path
                d="M6 10 C3 7 0 5 0 2.5 A2.5 2.5 0 0 1 2.5 0 C4 0 5 1 6 2.5 C7 1 8 0 9.5 0 A2.5 2.5 0 0 1 12 2.5 C12 5 9 7 6 10Z"
                fill="none"
                stroke="#a09070"
                strokeWidth="0.8"
              />
            </svg>
          </div>

          {/* Page content area */}
          <div className="relative px-4 py-8 pb-24 sm:py-10 sm:pl-14 sm:pr-6 md:pl-16 md:pr-10">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeTab}
                custom={direction}
                initial={{
                  x: direction * 50,
                  opacity: 0,
                  rotateZ: direction * 0.8,
                }}
                animate={{ x: 0, opacity: 1, rotateZ: 0 }}
                exit={{
                  x: direction * -50,
                  opacity: 0,
                  rotateZ: direction * -0.8,
                }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {children[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot-grid paper overlay */}
          <div
            className="pointer-events-none absolute inset-0 rounded-lg opacity-[0.18]"
            style={{
              backgroundImage: `radial-gradient(circle, #8a7a60 0.6px, transparent 0.6px)`,
              backgroundSize: "20px 20px",
              backgroundPosition: "10px 10px",
            }}
          />

          {/* Close Book button - bottom right, cozy styled */}
          <motion.button
            onClick={onClose}
            className="absolute bottom-5 right-5 z-30 flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2.5 font-serif text-sm transition-colors md:bottom-6 md:right-6 md:px-5 md:py-3 md:text-base"
            style={{
              background:
                "linear-gradient(135deg, #5a4030 0%, #4a3020 100%)",
              color: "#e0c8a0",
              border: "1.5px solid rgba(200,170,120,0.25)",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Close sketchbook"
            title="Close (Esc)"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h4L9 3.5h4.5A1.5 1.5 0 0 1 15 5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 13V4" />
              <path d="M1 2.5V13a1.5 1.5 0 0 0 1.5 1.5" />
              <path d="M9 3.5v11" />
            </svg>
            Close Book
          </motion.button>

          {/* Keyboard shortcuts hint */}
          <motion.div
            className="absolute bottom-5 left-5 z-30 hidden rounded-lg px-3 py-2 font-serif text-xs md:block"
            style={{
              background: "rgba(90, 64, 48, 0.9)",
              color: "#e0c8a0",
              border: "1px solid rgba(200,170,120,0.2)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            <div className="flex flex-col gap-1">
              <span>⌨️ Shortcuts:</span>
              <span className="opacity-80">← → or 1-7 to navigate</span>
              <span className="opacity-80">Esc to close</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
