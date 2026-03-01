"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExternalLink, Github, X } from "lucide-react";

interface Project {
  title: string;
  subtitle: string;
  points: string[];
  stack: string[];
  rotation: number;
  tapeColor: string;
  caseStudy: {
    problem: string;
    approach: string;
    outcome: string;
  };
}

const projects: Project[] = [
  {
    title: "Blockchain Donation Platform",
    subtitle: "Transparent blockchain-based donation tracking platform (C-DAC)",
    points: [
      "Built full-stack platform with Solidity smart contracts for transparent donation flows and 99.9% transaction accuracy.",
      "FastAPI + Web3.py backend, Next.js/React frontend, ML-based fraud detection.",
      "Deployed across Ethereum & Polygon with MongoDB indexing and Chart.js analytics.",
    ],
    stack: [
      "Solidity",
      "Ethereum",
      "Polygon",
      "FastAPI",
      "MongoDB",
      "Next.js",
      "React",
      "Redux",
      "scikit-learn",
    ],
    rotation: -1.5,
    tapeColor: "var(--highlight-yellow)",
    caseStudy: {
      problem:
        "Donation platforms often lack transparency, making it hard for donors to verify where funds end up. Traditional systems are opaque and vulnerable to fraud.",
      approach:
        "Designed a blockchain-first architecture using Solidity smart contracts on Ethereum and Polygon. Built a FastAPI backend with Web3.py for contract interaction, a Next.js frontend for donor/admin dashboards, and integrated an ML model for fraud anomaly detection.",
      outcome:
        "Achieved 99.9% transaction accuracy with transparent, on-chain donation tracking. Chart.js-powered analytics gave real-time visibility into fund allocation and usage patterns.",
    },
  },
  {
    title: "AI-Powered Nmap Security Assistant",
    subtitle: "Agentic cybersecurity tool combining Nmap with AI",
    points: [
      "Natural-language interface that turns security questions into Nmap commands and parses results.",
      "Demonstrates agentic workflow: intent detection, tool selection, execution, and AI-powered vulnerability analysis.",
    ],
    stack: ["Python", "Nmap", "Network Security", "LLM/AI", "CLI tools"],
    rotation: 2,
    tapeColor: "var(--highlight-blue)",
    caseStudy: {
      problem:
        "Running Nmap scans requires memorizing complex flag combinations. Security professionals and students need a faster way to translate intent into actionable scan commands.",
      approach:
        "Built an agentic pipeline that accepts plain English queries, maps user intent to Nmap command templates, executes scans, and uses an LLM to summarize and analyze results with suggested next steps.",
      outcome:
        "Reduced scan setup time significantly and provided AI-generated vulnerability summaries, making security reconnaissance accessible to broader audiences.",
    },
  },
  {
    title: "AI Enterprise Assistant (RAG)",
    subtitle: "Offline RAG-based enterprise assistant with Llama 3.1",
    points: [
      "Uses Llama 3.1 (70B) and Chroma DB to drastically reduce query time for enterprise documents.",
      "Role-based access control with semantic search and full data sovereignty via local models.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "LangChain",
      "Llama 3.1",
      "Chroma DB",
      "Docker",
    ],
    rotation: -0.5,
    tapeColor: "var(--highlight-green)",
    caseStudy: {
      problem:
        "Enterprises dealing with sensitive documents cannot rely on cloud-based AI solutions due to data sovereignty and privacy requirements.",
      approach:
        "Architected a fully offline RAG pipeline using Llama 3.1 (70B) running locally, with Chroma DB as the vector store. Built a FastAPI backend with role-based access control and a Next.js frontend for seamless document Q&A.",
      outcome:
        "Achieved fast, accurate retrieval over large document corpora while keeping all data on-premise. Role-based access ensures users only see authorized content.",
    },
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h2
          className="font-sans text-3xl font-bold sm:text-4xl"
          style={{ color: "var(--ink)" }}
        >
          Projects
        </h2>
        <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-40">
          <path
            d="M0 4 C10 7, 20 1, 30 4 C40 7, 50 1, 60 4"
            stroke="var(--ink)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <p
        className="font-serif text-sm"
        style={{ color: "var(--muted-foreground)" }}
      >
        Case study cards taped into the sketchbook. Click to read more.
      </p>

      {/* Projects grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.15 }}
            style={{ transform: `rotate(${project.rotation}deg)` }}
            whileHover={{ scale: 1.02, rotate: 0 }}
          >
            <Card className="relative overflow-visible border-none bg-card shadow-md">
              {/* Tape decoration */}
              <div
                className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-sm"
                style={{
                  background: project.tapeColor,
                  opacity: 0.7,
                  transform: `rotate(${project.rotation > 0 ? -3 : 3}deg)`,
                }}
              />

              <CardHeader className="pb-3 pt-6">
                <CardTitle
                  className="font-sans text-lg sm:text-xl"
                  style={{ color: "var(--ink)" }}
                >
                  {project.title}
                </CardTitle>
                <CardDescription className="font-serif text-sm">
                  {project.subtitle}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex flex-col gap-3">
                <ul className="flex flex-col gap-1.5">
                  {project.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 font-serif text-xs leading-relaxed sm:text-sm"
                      style={{ color: "var(--card-foreground)" }}
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: "var(--primary)" }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Stack badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="mt-2 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="font-serif text-xs"
                    asChild
                  >
                    <a
                      href="https://github.com/Hyperterror"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-1 h-3 w-3" />
                      GitHub
                    </a>
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="font-serif text-xs"
                    onClick={() => setSelectedProject(project)}
                  >
                    <ExternalLink className="mr-1 h-3 w-3" />
                    Case Study
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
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
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-background/80"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal content */}
            <motion.div
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-lg p-6 shadow-2xl sm:p-8"
              style={{
                background: "var(--paper)",
                border: "2px solid var(--border)",
              }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 rounded-full p-1 transition-colors hover:bg-secondary"
              >
                <X className="h-5 w-5" style={{ color: "var(--muted-foreground)" }} />
              </button>

              {/* Paper lines background */}
              <div className="paper-lines pointer-events-none absolute inset-0 rounded-lg opacity-20" />

              <div className="relative flex flex-col gap-5">
                <h3
                  className="font-sans text-2xl font-bold"
                  style={{ color: "var(--ink)" }}
                >
                  {selectedProject.title}
                </h3>

                {/* Hand-drawn divider */}
                <svg
                  width="100%"
                  height="4"
                  viewBox="0 0 200 4"
                  preserveAspectRatio="none"
                  className="opacity-30"
                >
                  <path
                    d="M0 2 C30 0, 60 4, 100 2 C140 0, 170 4, 200 2"
                    stroke="var(--ink)"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>

                {[
                  { label: "Problem", text: selectedProject.caseStudy.problem },
                  {
                    label: "Approach",
                    text: selectedProject.caseStudy.approach,
                  },
                  {
                    label: "Outcome",
                    text: selectedProject.caseStudy.outcome,
                  },
                ].map((section) => (
                  <div key={section.label}>
                    <h4
                      className="mb-1.5 font-sans text-lg font-semibold"
                      style={{ color: "var(--primary)" }}
                    >
                      {section.label}
                    </h4>
                    <p
                      className="font-serif text-sm leading-relaxed"
                      style={{ color: "var(--card-foreground)" }}
                    >
                      {section.text}
                    </p>
                  </div>
                ))}

                {/* Tech stack */}
                <div>
                  <h4
                    className="mb-2 font-sans text-lg font-semibold"
                    style={{ color: "var(--primary)" }}
                  >
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="font-mono text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
