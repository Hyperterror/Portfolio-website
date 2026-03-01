"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { DeskBackground } from "@/components/layout/desk-background";
import { SketchbookCover } from "@/components/layout/sketchbook-cover";
import { SketchbookShell } from "@/components/layout/sketchbook-shell";
import { AboutChapter } from "@/components/storytelling/about-chapter";
import { ProjectsChapter } from "@/components/storytelling/projects-chapter";
import { SkillsChapter } from "@/components/storytelling/skills-chapter";
import { JourneyChapter } from "@/components/storytelling/journey-chapter";
import { ContactChapter } from "@/components/storytelling/contact-chapter";

function ChapterDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-8 sm:py-12">
      <div className="h-px w-8 sm:w-12" style={{ background: "rgba(160,130,80,0.2)" }} />
      <svg width="12" height="12" viewBox="0 0 12 12" className="opacity-30">
        <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9,11 6,9.5 3,11 3.5,7.5 1,5 4.5,4.5" fill="none" stroke="#a09070" strokeWidth="0.8" />
      </svg>
      <div className="h-px w-8 sm:w-12" style={{ background: "rgba(160,130,80,0.2)" }} />
    </div>
  );
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DeskBackground>
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <SketchbookCover key="cover" onOpen={() => setIsOpen(true)} />
        ) : (
          <SketchbookShell key="shell" onClose={() => setIsOpen(false)}>
            <AboutChapter />
            <ChapterDivider />
            <ProjectsChapter />
            <ChapterDivider />
            <SkillsChapter />
            <ChapterDivider />
            <JourneyChapter />
            <ChapterDivider />
            <ContactChapter />
          </SketchbookShell>
        )}
      </AnimatePresence>
    </DeskBackground>
  );
}
