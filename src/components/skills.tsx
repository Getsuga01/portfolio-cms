"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { Database, Server, Cpu, Globe, Code, Zap, Shield, Terminal, GitBranch, Cloud, Layers, Box } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStaggerReveal, useRevealOnMount } from "@/lib/gsap";

const skillCategories = [
  {
    category: "Languages",
    icon: Code,
    color: "text-primary",
    bg: "bg-primary/10",
    skills: [
      { name: "Java", level: 95, years: 8 },
      { name: "TypeScript", level: 90, years: 5 },
      { name: "Go", level: 85, years: 3 },
      { name: "Python", level: 90, years: 6 },
      { name: "C#", level: 80, years: 3 },
      { name: "SQL", level: 95, years: 8 },
      { name: "Kotlin", level: 75, years: 2 },
      { name: "Rust", level: 60, years: 1 },
    ],
  },
  {
    category: "Frameworks & Platforms",
    icon: Layers,
    color: "text-accent",
    bg: "bg-accent/10",
    skills: [
      { name: "Spring Boot", level: 95, years: 7 },
      { name: "Next.js", level: 90, years: 4 },
      { name: ".NET 9", level: 85, years: 2 },
      { name: "Node.js", level: 90, years: 6 },
      { name: "React", level: 90, years: 5 },
      { name: "gRPC", level: 85, years: 3 },
      { name: "GraphQL", level: 80, years: 3 },
      { name: "tRPC", level: 75, years: 2 },
    ],
  },
  {
    category: "Infrastructure & Cloud",
    icon: Cloud,
    color: "text-success",
    bg: "bg-success/10",
    skills: [
      { name: "Kubernetes", level: 90, years: 5 },
      { name: "Docker", level: 95, years: 6 },
      { name: "Terraform", level: 85, years: 4 },
      { name: "AWS/GCP", level: 85, years: 5 },
      { name: "Helm", level: 80, years: 3 },
      { name: "OpenTofu", level: 75, years: 2 },
      { name: "ArgoCD", level: 80, years: 3 },
      { name: "Prometheus/Grafana", level: 85, years: 4 },
    ],
  },
  {
    category: "Data & AI/ML",
    icon: Cpu,
    color: "text-warning",
    bg: "bg-warning/10",
    skills: [
      { name: "PostgreSQL", level: 95, years: 8 },
      { name: "Redis", level: 90, years: 6 },
      { name: "Kafka", level: 85, years: 4 },
      { name: "OpenTelemetry", level: 90, years: 3 },
      { name: "Vector DBs", level: 80, years: 2 },
      { name: "LangChain", level: 75, years: 1 },
      { name: "RAG Systems", level: 80, years: 2 },
      { name: "MLOps", level: 70, years: 1 },
    ],
  },
  {
    category: "Developer Tools & Practices",
    icon: Terminal,
    color: "text-editorial-blue",
    bg: "bg-editorial-blue/10",
    skills: [
      { name: "Git/GitHub", level: 95, years: 8 },
      { name: "CI/CD", level: 90, years: 6 },
      { name: "TDD", level: 85, years: 5 },
      { name: "Domain-Driven Design", level: 90, years: 5 },
      { name: "Event Sourcing", level: 80, years: 3 },
      { name: "CQRS", level: 80, years: 3 },
      { name: "Architecture Decision Records", level: 90, years: 4 },
      { name: "Code Review", level: 95, years: 8 },
    ],
  },
  {
    category: "Security & Reliability",
    icon: Shield,
    color: "text-editorial-red",
    bg: "bg-editorial-red/10",
    skills: [
      { name: "OAuth2/OIDC", level: 90, years: 5 },
      { name: "mTLS", level: 80, years: 3 },
      { name: "Zero Trust", level: 75, years: 2 },
      { name: "Chaos Engineering", level: 70, years: 2 },
      { name: "SRE Practices", level: 85, years: 4 },
      { name: "Incident Response", level: 85, years: 5 },
      { name: "Compliance (LGPD/GDPR)", level: 80, years: 3 },
      { name: "Threat Modeling", level: 75, years: 2 },
    ],
  },
];

export function Skills() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);

  const { refs: cardRefs } = useStaggerReveal(skillCategories.length, {
    duration: 0.5,
    stagger: 0.08,
    ease: "back.out(1.4)",
    y: 16,
    opacity: 0,
    useScrollTrigger: true,
    container: gridRef,
  });

  useRevealOnMount(headerRef, {
    duration: 0.6,
    delay: 0.1,
    ease: "back.out(1.4)",
    y: 20,
    opacity: 0,
  });

  return (
    <section id="skills" className="section">
      <div className="container-custom">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-display-md font-display font-bold mb-4">Technical Expertise</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Deep expertise across the full stack with a focus on backend systems, infrastructure, and developer platforms.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.article
              ref={(el) => {
                cardRefs.current[catIndex] = el as HTMLElement | null;
              }}
              key={category.category}
              className={cn(
                "card-editorial opacity-0",
                "border-2 border-border hover:border-primary/50 transition-colors duration-300 focus-ring hover:-translate-y-1 transition-transform duration-300"
              )}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center border border-border/50", category.bg)}>
                  <category.icon className={cn("h-5 w-5", category.color)} />
                </div>
                <h3 className="text-heading-md font-serif font-semibold tracking-tight">{category.category}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.08 + index * 0.04, duration: 0.4 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-body-sm font-medium text-foreground font-sans">{skill.name}</span>
                      <span className="text-caption text-muted-foreground font-sans">{skill.years}yrs</span>
                    </div>
                    <div className="h-1.5 bg-secondary/50 rounded-full overflow-hidden border border-border/50">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: catIndex * 0.08 + index * 0.04 + 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-500 group-hover:shadow-glow"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-body-md text-muted-foreground mb-4">
            Always learning. Currently exploring: Rust, WebAssembly, and formal verification.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["Rust", "WASM", "TLA+", "eBPF", "Nix"].map((tech) => (
              <span key={tech} className="px-3 py-1 text-caption bg-secondary text-secondary-foreground rounded-full">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}