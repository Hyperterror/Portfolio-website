"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DeskBackground } from "@/components/layout/desk-background";
import { SketchbookCover } from "@/components/layout/sketchbook-cover";
import { SketchbookShell, type TabId } from "@/components/layout/sketchbook-shell";
import { ProfileSection } from "@/components/sections/profile-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { HackathonsSection } from "@/components/sections/hackathons-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { PlaygroundSection } from "@/components/sections/playground-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("profile");

  return (
    <DeskBackground>
      <div style={{ perspective: "1800px" }}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="cover"
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 1, ease: [0.4, 0.0, 0.2, 1] }}
            >
              <SketchbookCover onOpen={() => setIsOpen(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="shell"
              style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
              initial={{ rotateY: 70, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.2, 1] }}
            >
            <SketchbookShell
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onClose={() => setIsOpen(false)}
            >
              {{
                profile: <ProfileSection />,
                projects: <ProjectsSection />,
                skills: <SkillsSection />,
                hackathons: <HackathonsSection />,
                certifications: <CertificationsSection />,
                playground: <PlaygroundSection />,
                contact: <ContactSection />,
              }}
            </SketchbookShell>
          </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DeskBackground>
  );
}
