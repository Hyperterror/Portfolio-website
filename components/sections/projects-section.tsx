"use client";

import { useState, useRef, useEffect } from "react";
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
    githubUrl: "https://github.com/Hyperterror/TruthLedger",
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
    title: "AI Nmap Helper",
    subtitle: "Agentic cybersecurity tool combining Nmap with AI",
    points: [
      "Natural-language interface that turns security questions into Nmap commands and parses results.",
      "Demonstrates agentic workflow: intent detection, tool selection, execution, and AI-powered vulnerability analysis.",
      "Streamlines network reconnaissance for security professionals and students.",
    ],
    stack: ["Python", "Nmap", "Network Security", "LLM/AI", "CLI tools"],
    rotation: 2,
    tapeColor: "var(--highlight-blue)",
    githubUrl: "https://github.com/Hyperterror/AI-Nmap-Helper",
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
    title: "Enterprise AI Assistant",
    subtitle: "Offline RAG-based enterprise assistant with Llama 3.1",
    points: [
      "Uses Llama 3.1 (70B) and Chroma DB to drastically reduce query time for enterprise documents.",
      "Role-based access control with semantic search and full data sovereignty via local models.",
      "Fully offline solution ensuring data privacy and compliance.",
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
    githubUrl: "https://github.com/Hyperterror/EnterpriseAI-Assistant",
    caseStudy: {
      problem:
        "Enterprises dealing with sensitive documents cannot rely on cloud-based AI solutions due to data sovereignty and privacy requirements.",
      approach:
        "Architected a fully offline RAG pipeline using Llama 3.1 (70B) running locally, with Chroma DB as the vector store. Built a FastAPI backend with role-based access control and a Next.js frontend for seamless document Q&A.",
      outcome:
        "Achieved fast, accurate retrieval over large document corpora while keeping all data on-premise. Role-based access ensures users only see authorized content.",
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
    stack: [
      "Python",
      "OpenCV",
      "TensorFlow",
      "Computer Vision",
      "Machine Learning",
    ],
    rotation: 1.5,
    tapeColor: "var(--highlight-pink)",
    githubUrl: "https://github.com/Hyperterror/SignVista",
    caseStudy: {
      problem:
        "Communication barriers exist between sign language users and non-signers, limiting accessibility and inclusion in everyday interactions.",
      approach:
        "Developed a computer vision system using OpenCV and TensorFlow to detect and recognize sign language gestures in real-time, translating them into text or speech.",
      outcome:
        "Created an accessible tool that enables real-time sign language interpretation, improving communication accessibility for the deaf and hard-of-hearing community.",
    },
  },
  {
    title: "Legal Redline Sandbox",
    subtitle: "AI-powered legal document analysis and redlining tool",
    points: [
      "Automated legal document review and clause analysis using AI.",
      "Intelligent redlining suggestions for contract modifications.",
      "Streamlines legal workflow and reduces manual review time.",
    ],
    stack: [
      "Python",
      "NLP",
      "FastAPI",
      "AI/ML",
      "Document Processing",
    ],
    rotation: -1,
    tapeColor: "var(--tab-purple)",
    githubUrl: "https://github.com/Hyperterror/Legal_Redline_Sandbox",
    caseStudy: {
      problem:
        "Legal document review is time-consuming and requires extensive manual effort to identify issues, suggest changes, and track modifications.",
      approach:
        "Built an AI-powered system that analyzes legal documents, identifies key clauses, suggests modifications, and provides intelligent redlining capabilities using NLP and machine learning.",
      outcome:
        "Significantly reduced document review time while maintaining accuracy, enabling legal professionals to focus on strategic decision-making rather than manual document analysis.",
    },
  },
  {
    title: "TRIPseva (TripSync)",
    subtitle: "AI-powered group travel planning and companion matching",
    points: [
      "Smart matching algorithm with AI-powered compatibility scoring for travel companions.",
      "Personalized restaurant recommendations integrated into itineraries using Google Places API.",
      "Real-time compatibility filtering and member ratings system.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Clerk Auth",
      "Google Places API",
      "Tailwind CSS",
    ],
    rotation: 0.5,
    tapeColor: "var(--tab-orange)",
    githubUrl: "https://github.com/Hyperterror/TRIPseva",
    caseStudy: {
      problem:
        "Finding compatible travel companions is challenging, and planning group trips with diverse preferences for food, accommodation, and activities is time-consuming.",
      approach:
        "Built a Next.js application with AI-powered compatibility matching based on lifestyle, food preferences, and accommodation choices. Integrated Google Places API for personalized dining recommendations and created a comprehensive trip planning system with user ratings.",
      outcome:
        "85% MVP complete with enhanced compatibility matching, real-time filtering, and a responsive design system. Users can discover compatible travel groups, manage preferences, and plan trips with AI-generated itineraries.",
    },
  },
  {
    title: "Event Contact System",
    subtitle: "Comprehensive event management with role-based access control",
    points: [
      "Role-based access control with Admin, Core, and Participant permissions.",
      "Real-time messaging with event chat and private subevent chats.",
      "Complete event lifecycle management with announcements, schedules, and subevents.",
    ],
    stack: [
      "Python",
      "Streamlit",
      "MySQL",
      "Real-time Chat",
      "File Uploads",
    ],
    rotation: -2,
    tapeColor: "var(--tab-red)",
    githubUrl: "https://github.com/Hyperterror/Event",
    caseStudy: {
      problem:
        "Event organizers need a centralized system to manage participants, communicate updates, coordinate schedules, and handle subevents with different access levels.",
      approach:
        "Developed a Streamlit-based event management system with three-tier role-based access control. Implemented real-time messaging, announcement posting, schedule management, and subevent registration with capacity tracking.",
      outcome:
        "Created a comprehensive platform with modern gradient UI, color-coded status indicators, and role badges. Features include event chat, subevent-specific chats, file attachments, and complete event lifecycle management from creation to completion.",
    },
  },
];

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const containerRef = useRef<HTMLDivElement>(null);

  // Animate SVG strokes on mount
  useEffect(() => {
    if (!containerRef.current || typeof window === 'undefined') return;
    
    const anime = (window as any).anime;
    if (!anime) return;

    const svgs = containerRef.current.querySelectorAll('svg[data-animate="stroke"]');
    svgs.forEach((svg, index) => {
      const paths = svg.querySelectorAll('path');
      paths.forEach((path: any) => {
        const length = path.getTotalLength?.() || 0;
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;

        anime({
          targets: path,
          strokeDashoffset: [length, 0],
          duration: 800,
          easing: 'easeOutQuad',
          delay: index * 120,
        });
      });
    });
  }, [filter]);

  const categories = ["all", "AI/ML", "Blockchain", "Security", "Full-Stack"];
  
  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => {
        if (filter === "AI/ML") return p.stack.some(s => ["Python", "AI/ML", "LLM/AI", "TensorFlow", "Llama 3.1"].includes(s));
        if (filter === "Blockchain") return p.stack.includes("Solidity") || p.stack.includes("Ethereum");
        if (filter === "Security") return p.stack.includes("Nmap") || p.stack.includes("Network Security");
        if (filter === "Full-Stack") return p.stack.includes("Next.js") || p.stack.includes("FastAPI");
        return true;
      });

  return (
    <div ref={containerRef} className="flex flex-col gap-6">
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

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`rounded-full px-3 py-1 font-serif text-xs transition-all sm:text-sm ${
              filter === cat
                ? "shadow-md scale-105"
                : "opacity-60 hover:opacity-100"
            }`}
            style={{
              background: filter === cat ? "var(--primary)" : "var(--secondary)",
              color: filter === cat ? "var(--primary-foreground)" : "var(--secondary-foreground)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects grid */}
      <AnimatePresence mode="wait">
        <motion.div 
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ y: 30, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -30, opacity: 0, scale: 0.9 }}
              transition={{ 
                delay: i * 0.08,
                type: "spring",
                stiffness: 100,
                damping: 15
              }}
              style={{ transform: `rotate(${project.rotation}deg)` }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0,
                zIndex: 10,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              whileTap={{ scale: 0.98 }}
            >
            <Card className="relative overflow-visible bordered-card border-none">
              {/* SVG sketch-drawing decoration */}
              <svg 
                width="100%" 
                height="3" 
                viewBox="0 0 200 3" 
                preserveAspectRatio="none" 
                className="absolute left-0 right-0 top-px"
                data-animate="stroke"
                style={{ opacity: 0.25, height: '3px' }}
              >
                <path
                  d="M0 1.5 Q50 0.5, 100 1.5 T200 1.5"
                  stroke="var(--primary)"
                  strokeWidth="1"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>

              {/* Tape decoration */}
              <motion.div
                className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-sm"
                style={{
                  background: project.tapeColor,
                  opacity: 0.7,
                  transform: `rotate(${project.rotation > 0 ? -3 : 3}deg)`,
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.08 + 0.2, duration: 0.4 }}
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
                      href={project.githubUrl}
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
      </motion.div>
      </AnimatePresence>

      {/* Case study modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal content */}
            <motion.div
              className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-lg p-6 shadow-2xl sm:p-8"
              style={{
                background: "var(--paper)",
                border: "2px solid var(--border)",
              }}
              initial={{ scale: 0.8, y: 50, opacity: 0, rotateX: -15 }}
              animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.8, y: 50, opacity: 0, rotateX: 15 }}
              transition={{ 
                type: "spring",
                stiffness: 300,
                damping: 25
              }}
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
