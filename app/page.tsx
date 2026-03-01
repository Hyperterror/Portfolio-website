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
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="cover"
            exit={{ opacity: 0, scale: 0.85, rotateZ: -3 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <SketchbookCover onOpen={() => setIsOpen(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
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
    </DeskBackground>
  );
}
