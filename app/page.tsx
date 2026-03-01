import { HeroChapter } from "@/components/storytelling/hero-chapter";
import { AboutChapter } from "@/components/storytelling/about-chapter";
import { ProjectsChapter } from "@/components/storytelling/projects-chapter";
import { SkillsChapter } from "@/components/storytelling/skills-chapter";
import { JourneyChapter } from "@/components/storytelling/journey-chapter";
import { ContactChapter } from "@/components/storytelling/contact-chapter";
import { StoryNav } from "@/components/storytelling/story-nav";

export default function Home() {
  return (
    <main className="relative">
      <StoryNav />
      <HeroChapter />

      {/* Narrative divider */}
      <div className="flex justify-center">
        <div className="h-24 w-px bg-border" />
      </div>

      <AboutChapter />

      <div className="flex justify-center">
        <div className="h-24 w-px bg-border" />
      </div>

      <ProjectsChapter />

      <div className="flex justify-center">
        <div className="h-24 w-px bg-border" />
      </div>

      <SkillsChapter />

      <div className="flex justify-center">
        <div className="h-24 w-px bg-border" />
      </div>

      <JourneyChapter />

      <div className="flex justify-center">
        <div className="h-24 w-px bg-border" />
      </div>

      <ContactChapter />
    </main>
  );
}
