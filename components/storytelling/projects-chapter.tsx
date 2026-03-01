"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChapterReveal, StaggerChildren, StaggerItem } from "./chapter-reveal";
import { Github, X } from "lucide-react";

interface Project {
  title: string;
  subtitle: string;
  stack: string[];
  githubUrl: string;
  caseStudy: {
    problem: string;
    approach: string;
    outcome: string;
  };
}

const projects: Project[] = [
  {
    title: "TruthLedger",
    subtitle: "Transparent blockchain-based donation tracking platform",
    stack: ["Solidity", "Ethereum", "Polygon", "FastAPI", "MongoDB", "Next.js", "React", "scikit-learn"],
    githubUrl: "https://github.com/Hyperterror/TruthLedger",
    caseStudy: {
      problem: "Donation platforms often lack transparency, making it hard for donors to verify where funds end up.",
      approach: "Designed a blockchain-first architecture using Solidity smart contracts on Ethereum and Polygon with ML fraud detection.",
      outcome: "Achieved 99.9% transaction accuracy with transparent, on-chain donation tracking and real-time analytics.",
    },
  },
  {
    title: "AI Nmap Helper",
    subtitle: "Agentic cybersecurity tool combining Nmap with AI",
    stack: ["Python", "Nmap", "Network Security", "LLM/AI", "CLI"],
    githubUrl: "https://github.com/Hyperterror/AI-Nmap-Helper",
    caseStudy: {
      problem: "Running Nmap scans requires memorizing complex flag combinations.",
      approach: "Built an agentic pipeline accepting plain English queries, mapping intent to Nmap commands with LLM analysis.",
      outcome: "Reduced scan setup time and provided AI-generated vulnerability summaries.",
    },
  },
  {
    title: "Enterprise AI Assistant",
    subtitle: "Offline RAG-based enterprise assistant with Llama 3.1",
    stack: ["Python", "FastAPI", "Next.js", "LangChain", "Llama 3.1", "Chroma DB", "Docker"],
    githubUrl: "https://github.com/Hyperterror/EnterpriseAI-Assistant",
    caseStudy: {
      problem: "Enterprises cannot rely on cloud-based AI due to data sovereignty requirements.",
      approach: "Architected a fully offline RAG pipeline using Llama 3.1 running locally with role-based access.",
      outcome: "Fast, accurate retrieval while keeping all data on-premise with authorized access controls.",
    },
  },
  {
    title: "SignVista",
    subtitle: "Computer vision system for sign language recognition",
    stack: ["Python", "OpenCV", "TensorFlow", "Computer Vision", "ML"],
    githubUrl: "https://github.com/Hyperterror/SignVista",
    caseStudy: {
      problem: "Communication barriers exist between sign language users and non-signers.",
      approach: "Developed a computer vision system using OpenCV and TensorFlow for real-time gesture recognition.",
      outcome: "Created an accessible tool for real-time sign language interpretation.",
    },
  },
  {
    title: "Legal Redline Sandbox",
    subtitle: "AI-powered legal document analysis and redlining",
    stack: ["Python", "NLP", "FastAPI", "AI/ML", "Document Processing"],
    githubUrl: "https://github.com/Hyperterror/Legal_Redline_Sandbox",
    caseStudy: {
      problem: "Legal document review is time-consuming and requires extensive manual effort.",
      approach: "Built an AI-powered system using NLP for clause analysis and intelligent redlining.",
      outcome: "Significantly reduced review time while maintaining accuracy.",
    },
  },
  {
    title: "TRIPseva",
    subtitle: "AI-powered group travel planning and companion matching",
    stack: ["Next.js", "React", "TypeScript", "MongoDB", "Clerk Auth", "Google Places API"],
    githubUrl: "https://github.com/Hyperterror/TRIPseva",
    caseStudy: {
      problem: "Finding compatible travel companions and planning group trips is challenging.",
      approach: "Built a Next.js app with AI compatibility matching and Google Places integration.",
      outcome: "85% MVP complete with enhanced matching, real-time filtering, and AI itineraries.",
    },
  },
];

export function ProjectsChapter() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div id="projects">
      <ChapterReveal>
        <div className="flex items-center gap-3">
          <span
            className="font-mono text-[10px] tracking-[0.3em] uppercase"
            style={{ color: "var(--accent-muted)" }}
          >
            Chapter II
          </span>
          <svg width="40" height="6" viewBox="0 0 40 6" className="opacity-40">
            <path d="M0 3 C8 0, 16 6, 24 3 C32 0, 36 6, 40 3" stroke="var(--ink-light)" strokeWidth="1" fill="none" />
          </svg>
        </div>
      </ChapterReveal>

      <ChapterReveal delay={0.1}>
        <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl" style={{ color: "var(--ink)" }}>
          The Work
        </h2>
      </ChapterReveal>

      <ChapterReveal delay={0.15}>
        <div className="mt-4 h-px w-16" style={{ background: "var(--accent)" }} />
      </ChapterReveal>

      <ChapterReveal delay={0.2}>
        <p className="mt-6 font-serif text-sm leading-relaxed sm:text-base" style={{ color: "var(--ink-light)" }}>
          Each project is a chapter of its own -- a problem that needed solving,
          an idea that needed building, a challenge that demanded creative thinking.
          Click any card to read its story.
        </p>
      </ChapterReveal>

      {/* Project cards */}
      <StaggerChildren className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.title}>
            <button
              onClick={() => setSelectedProject(project)}
              className="group flex h-full w-full cursor-pointer flex-col items-start rounded-sm p-5 text-left transition-all hover:shadow-md"
              style={{
                background: "var(--secondary)",
                border: "1.5px solid rgba(160,130,80,0.15)",
              }}
            >
              <h3 className="font-sans text-base font-semibold transition-colors sm:text-lg" style={{ color: "var(--ink)" }}>
                {project.title}
              </h3>
              <p className="mt-1.5 font-serif text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ink-light)" }}>
                {project.subtitle}
              </p>

              <div className="mt-3 flex flex-wrap gap-1">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-sm px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px]"
                    style={{ background: "var(--muted)", color: "var(--ink-light)" }}
                  >
                    {tech}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="rounded-sm px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px]" style={{ background: "var(--muted)", color: "var(--ink-light)" }}>
                    +{project.stack.length - 4}
                  </span>
                )}
              </div>

              <span
                className="mt-auto pt-3 font-mono text-[10px] opacity-0 transition-opacity group-hover:opacity-100"
                style={{ color: "var(--accent)" }}
              >
                {"Read the story ->"}
              </span>
            </button>
          </StaggerItem>
        ))}
      </StaggerChildren>

      {/* Case study modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "rgba(26,18,12,0.85)", backdropFilter: "blur(4px)" }}
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              className="relative z-10 max-h-[85vh] w-full max-w-md overflow-y-auto rounded-sm p-6 sm:p-8"
              style={{
                background: "linear-gradient(165deg, #f5eed8 0%, #efe5cc 50%, #eadfc5 100%)",
                border: "2px solid rgba(160,130,80,0.25)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              }}
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-3 right-3 rounded-full p-1.5 transition-colors hover:opacity-70"
                style={{ color: "var(--ink-light)" }}
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-serif text-xl font-bold sm:text-2xl" style={{ color: "var(--ink)" }}>
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-serif text-xs sm:text-sm" style={{ color: "var(--ink-light)" }}>
                {selectedProject.subtitle}
              </p>

              <div className="mt-5 h-px w-full" style={{ background: "rgba(160,130,80,0.2)" }} />

              {[
                { label: "The Problem", text: selectedProject.caseStudy.problem },
                { label: "The Approach", text: selectedProject.caseStudy.approach },
                { label: "The Outcome", text: selectedProject.caseStudy.outcome },
              ].map((section) => (
                <div key={section.label} className="mt-5">
                  <h4
                    className="font-mono text-[10px] tracking-[0.2em] uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    {section.label}
                  </h4>
                  <p className="mt-2 font-serif text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ink)" }}>
                    {section.text}
                  </p>
                </div>
              ))}

              {/* Stack */}
              <div className="mt-5">
                <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--accent)" }}>
                  Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-1">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm px-2 py-0.5 font-mono text-[10px]"
                      style={{ background: "var(--muted)", color: "var(--ink-light)" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link */}
              <div className="mt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hand-drawn-border inline-flex items-center gap-2 px-4 py-2 font-serif text-xs transition-all hover:opacity-80 sm:text-sm"
                  style={{
                    background: "var(--ink)",
                    color: "var(--paper)",
                    border: "1.5px solid var(--ink)",
                  }}
                >
                  <Github className="h-4 w-4" />
                  View Source
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
