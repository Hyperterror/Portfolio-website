"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Cloud, Paperclip } from "lucide-react";

interface CertGroup {
  title: string;
  icon: React.ElementType;
  items: string[];
  color: string;
}

const certGroups: CertGroup[] = [
  {
    title: "Google Cloud Skill Badges",
    icon: Cloud,
    color: "var(--tab-blue)",
    items: [
      "Build Real-World AI Applications with Gemini and Imagen",
      "Develop GenAI Apps with Gemini and Streamlit",
      "Explore Generative AI with Vertex AI Gemini API",
      "Inspect Rich Documents with Gemini Multimodality and Multimodal RAG",
      "Prompt Design in Vertex AI",
    ],
  },
  {
    title: "Professional Certifications",
    icon: Shield,
    color: "var(--tab-green)",
    items: [
      "Google Cybersecurity Professional Certificate (Coursera)",
      "Ethical Hacking",
      "JavaScript Specialist",
      "DELF A2 French",
    ],
  },
];

const fadeUp = {
  initial: { y: 15, opacity: 0 },
  animate: { y: 0, opacity: 1 },
};

export function CertificationsSection() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h2
          className="font-sans text-3xl font-bold sm:text-4xl"
          style={{ color: "var(--ink)" }}
        >
          Certifications
        </h2>
        <svg width="60" height="8" viewBox="0 0 60 8" className="opacity-40">
          <path
            d="M0 4 C10 1, 20 7, 30 4 C40 1, 50 7, 60 4"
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
        A collection of badges and certifications earned along the way.
      </p>

      <div className="flex flex-col gap-6">
        {certGroups.map((group, i) => (
          <motion.div key={group.title} {...fadeUp} transition={{ delay: i * 0.15 }}>
            <Card className="border-none bg-secondary/40 shadow-sm">
              <CardHeader className="px-4 py-3 pb-2">
                <div className="flex items-center gap-2">
                  <group.icon
                    className="h-5 w-5"
                    style={{ color: group.color }}
                  />
                  <CardTitle
                    className="font-sans text-lg font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    {group.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <ul className="flex flex-col gap-2">
                  {group.items.map((item, j) => (
                    <motion.li
                      key={item}
                      className="flex items-start gap-2.5 rounded-md p-2"
                      style={{ background: j % 2 === 0 ? "var(--card)" : "transparent" }}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.15 + j * 0.05 }}
                    >
                      {/* Badge icon */}
                      <svg
                        className="mt-0.5 shrink-0"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <circle
                          cx="8"
                          cy="6"
                          r="5"
                          stroke={group.color}
                          strokeWidth="1.5"
                          fill="none"
                        />
                        <path
                          d="M5 11 L5 15 L8 13 L11 15 L11 11"
                          stroke={group.color}
                          strokeWidth="1"
                          fill="none"
                        />
                      </svg>
                      <span
                        className="font-serif text-xs leading-relaxed sm:text-sm"
                        style={{ color: "var(--card-foreground)" }}
                      >
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Verification note */}
      <motion.div
        className="flex items-center gap-2 rounded-md p-3"
        style={{
          background: "var(--highlight-yellow)",
          transform: "rotate(-0.5deg)",
        }}
        {...fadeUp}
        transition={{ delay: 0.4 }}
      >
        <Paperclip className="h-4 w-4 shrink-0" style={{ color: "var(--ink)" }} />
        <p className="font-serif text-xs sm:text-sm" style={{ color: "var(--ink)" }}>
          Links to verification available on request.
        </p>
      </motion.div>
    </div>
  );
}
