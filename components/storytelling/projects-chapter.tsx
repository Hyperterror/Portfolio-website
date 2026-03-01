"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChapterReveal, StaggerChildren, StaggerItem } from "./chapter-reveal";
import { ExternalLink, Github, X } from "lucide-react";

interface Project {
  title: string;
  subtitle: string;
  points: string[];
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
    points: [
      "Built full-stack platform with Solidity smart contracts for transparent donation flows and 99.9% transaction accuracy.",
      "FastAPI + Web3.py backend, Next.js/React frontend, ML-based fraud detection.",
      "Deployed across Ethereum & Polygon with MongoDB indexing and Chart.js analytics.",
    ],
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
    points: [
      "Natural-language interface that turns security questions into Nmap commands.",
      "Agentic workflow: intent detection, tool selection, execution, and AI vulnerability analysis.",
      "Streamlines network reconnaissance for security professionals.",
    ],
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
    points: [
      "Uses Llama 3.1 (70B) and Chroma DB for fast enterprise document queries.",
      "Role-based access control with semantic search and full data sovereignty.",
      "Fully offline solution ensuring data privacy and compliance.",
    ],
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
    points: [
      "Real-time sign language detection and translation using machine learning.",
      "Computer vision pipeline for gesture recognition and interpretation.",
      "Accessibility-focused tool bridging communication gaps.",
    ],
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
    points: [
      "Automated legal document review and clause analysis using AI.",
      "Intelligent redlining suggestions for contract modifications.",
      "Streamlines legal workflow and reduces manual review time.",
    ],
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
    points: [
      "Smart matching algorithm with AI compatibility scoring for travel companions.",
      "Personalized restaurant recommendations via Google Places API.",
      "Real-time filtering and member ratings system.",
    ],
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
    <section className="relative px-6 py-32 sm:py-40" id="projects">
      <div className="mx-auto max-w-5xl">
        <ChapterReveal>
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-primary">
            Chapter II
          </span>
        </ChapterReveal>

        <ChapterReveal delay={0.1}>
          <h2 className="mt-4 font-serif text-4xl font-bold text-foreground sm:text-5xl" style={{ textWrap: "balance" }}>
            The Work
          </h2>
        </ChapterReveal>

        <ChapterReveal delay={0.2}>
          <div className="mt-6 h-px w-16 bg-border" />
        </ChapterReveal>

        <ChapterReveal delay={0.3}>
          <p className="mt-8 max-w-2xl font-sans text-lg leading-relaxed text-muted-foreground">
            Each project is a chapter of its own -- a problem that needed solving,
            an idea that needed building, a challenge that demanded creative thinking.
          </p>
        </ChapterReveal>

        {/* Projects grid */}
        <StaggerChildren className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <button
                onClick={() => setSelectedProject(project)}
                className="group flex h-full w-full flex-col items-start rounded-lg border border-border bg-card p-6 text-left transition-all hover:border-primary/30 hover:bg-secondary"
              >
                <h3 className="font-serif text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">
                  {project.subtitle}
                </p>

                {/* Tech stack */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <span className="mt-auto pt-4 font-mono text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Read the story &rarr;
                </span>
              </button>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>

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
              className="absolute inset-0 bg-background/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-lg border border-border bg-card p-8"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-serif text-2xl font-bold text-foreground">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-sans text-sm text-muted-foreground">
                {selectedProject.subtitle}
              </p>

              <div className="mt-6 h-px w-full bg-border" />

              {[
                { label: "The Problem", text: selectedProject.caseStudy.problem },
                { label: "The Approach", text: selectedProject.caseStudy.approach },
                { label: "The Outcome", text: selectedProject.caseStudy.outcome },
              ].map((section) => (
                <div key={section.label} className="mt-6">
                  <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                    {section.label}
                  </h4>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-card-foreground">
                    {section.text}
                  </p>
                </div>
              ))}

              {/* Tech stack */}
              <div className="mt-6">
                <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                  Tech Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="mt-6 flex gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 font-sans text-sm text-secondary-foreground transition-colors hover:bg-muted"
                >
                  <Github className="h-4 w-4" />
                  View Source
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
