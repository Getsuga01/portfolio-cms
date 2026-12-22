"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Github, ExternalLink, Star, Database, Server, Cpu, Globe, Users, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useStaggerReveal, useRevealOnMount } from "@/lib/gsap";

const projects = [
  {
    id: "1",
    title: "Projects-2026",
    shortDesc: "Polyglot portfolio: 11 projects demonstrating distributed architecture, platform engineering, AI/ML applied, streaming and GitOps",
    description: "A comprehensive showcase of 11 production-grade projects spanning Java Spring Boot, .NET 9, Python, Go, and Terraform. Demonstrates end-to-end distributed systems thinking from API Gateway through order orchestration, telemetry pipelines, and GitOps delivery.",
    thumbnail: "/thumbnails/projects-2026.jpg",
    tags: ["Java", "C#", "Go", "Python", "Terraform", "Kubernetes"],
    category: "Platform Engineering",
    featured: true,
    metrics: [
      { label: "Services", value: "11" },
      { label: "Languages", value: "5" },
      { label: "Infrastructure", value: "K8s" },
    ],
    links: { demo: "https://github.com/Getsuga01/Projects-2026", repo: "https://github.com/Getsuga01/Projects-2026" },
  },
  {
    id: "2",
    title: "agent-skills-catalog",
    shortDesc: "Catalog of 341 skills and 13 AI agents by profile (dev, security, data) with MCP server connecting to OpenCode",
    description: "A comprehensive ecosystem of 341 curated AI skills and 13 specialized agents organized by developer profile. Includes an MCP server that connects the entire catalog to OpenCode for seamless agent orchestration.",
    thumbnail: "/thumbnails/agent-skills.jpg",
    tags: ["JavaScript", "MCP", "AI Agents", "OpenCode"],
    category: "AI/ML",
    featured: true,
    metrics: [
      { label: "Skills", value: "341" },
      { label: "Agents", value: "13" },
      { label: "Profiles", value: "3" },
    ],
    links: { demo: "https://github.com/Getsuga01/agent-skills-catalog", repo: "https://github.com/Getsuga01/agent-skills-catalog" },
  },
  {
    id: "3",
    title: "erp-data-platform",
    shortDesc: "ERP → DW → IA: Incremental ETL by watermark, star schema SQLite, data quality gate, pluggable text-to-SQL copilot, MCP server, LGPD/DSAR",
    description: "End-to-end data platform transforming ERP data into analytics-ready warehouse with AI-powered text-to-SQL copilot. Features incremental watermark-based ETL, automated data quality gates, and compliance tooling for LGPD/DSAR.",
    thumbnail: "/thumbnails/erp-data.jpg",
    tags: ["TypeScript", "SQLite", "ETL", "MCP", "LGPD"],
    category: "Data Engineering",
    featured: true,
    metrics: [
      { label: "ETL", value: "Watermark" },
      { label: "Schema", value: "Star" },
      { label: "Compliance", value: "LGPD" },
    ],
    links: { demo: "https://github.com/Getsuga01/erp-data-platform", repo: "https://github.com/Getsuga01/erp-data-platform" },
  },
  {
    id: "4",
    title: "telemetry-pipeline",
    shortDesc: "Observability pipeline: metrics, logs, traces with OpenTelemetry, Go, and modern streaming architecture",
    description: "High-performance telemetry pipeline built in Go with OpenTelemetry. Handles metrics, logs, and traces with configurable sampling, aggregation, and export to multiple backends.",
    thumbnail: "/thumbnails/telemetry.jpg",
    tags: ["Go", "OpenTelemetry", "Observability", "Streaming"],
    category: "Platform Engineering",
    featured: false,
    metrics: [
      { label: "Throughput", value: "1M+ events/s" },
      { label: "Latency", value: "<5ms p99" },
    ],
    links: { demo: "https://github.com/Getsuga01/telemetry-pipeline", repo: "https://github.com/Getsuga01/telemetry-pipeline" },
  },
  {
    id: "5",
    title: "order-orchestration",
    shortDesc: "Order orchestration system with saga pattern, event-driven architecture, and Spring Boot",
    description: "Microservices-based order orchestration implementing the saga pattern for distributed transactions. Features event-driven communication, compensation handling, and idempotent operations.",
    thumbnail: "/thumbnails/order-orch.jpg",
    tags: ["Java", "Spring Boot", "Kafka", "Saga Pattern"],
    category: "Backend",
    featured: false,
    metrics: [
      { label: "Services", value: "6" },
      { label: "Pattern", value: "Saga" },
    ],
    links: { demo: "https://github.com/Getsuga01/order-orchestration", repo: "https://github.com/Getsuga01/order-orchestration" },
  },
  {
    id: "6",
    title: "techfix-erp",
    shortDesc: "Specialized ERP for electronics repair with FSM, RBAC, PDF reports, and field service management",
    description: "Full-stack ERP tailored for electronics repair businesses. Features finite state machines for repair workflows, role-based access control, automated PDF report generation, and field service scheduling.",
    thumbnail: "/thumbnails/techfix.jpg",
    tags: ["TypeScript", "React", "FSM", "RBAC", "PDF"],
    category: "Full-Stack",
    featured: false,
    metrics: [
      { label: "Workflows", value: "FSM" },
      { label: "Auth", value: "RBAC" },
    ],
    links: { demo: "https://github.com/Getsuga01/techfix-erp", repo: "https://github.com/Getsuga01/techfix-erp" },
  },
];

export function FeaturedProjects() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLHeadingElement>(null);

  const { refs: cardRefs } = useStaggerReveal(projects.length, {
    duration: 0.5,
    stagger: 0.06,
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
    <section id="projects" className="section">
      <div className="container-custom">
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <h2 className="text-display-md font-display font-bold mb-2">Featured Projects</h2>
            <p className="text-body-lg text-muted-foreground">Production-grade systems solving real engineering challenges</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <a href="/projects">View All Projects <ArrowRight className="h-4 w-4 ml-1" /></a>
          </Button>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              ref={(el) => {
                cardRefs.current[index] = el as HTMLElement | null;
              }}
              key={project.id}
              className="opacity-0"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <ProjectCard project={project} />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center mt-12"
        >
          <Button variant="editorial" size="lg" asChild>
            <a href="/projects">Explore All 11 Projects →</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const Icon = categoryIcons[project.category] || Server;

  return (
    <Card
      className={cn(
        "h-full group relative overflow-hidden card-editorial",
        "border-2 border-border hover:border-primary/50 transition-colors duration-300 focus-ring"
      )}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
        {project.thumbnail ? (
          <motion.img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icon className="h-16 w-16 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className={cn("badge badge-primary", "border border-border/50 text-xs font-sans")}>{project.category}</span>
        </div>
        {project.featured && (
          <div className="absolute top-4 right-4">
            <span className={cn("badge badge-accent", "border border-border/50 text-xs font-sans")}>Featured</span>
          </div>
        )}
      </div>

      <CardContent className="pt-0">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="h-4 w-4 text-primary" />
          <span className="text-caption text-primary font-medium font-sans tracking-wider uppercase">
            {project.category}
          </span>
        </div>

        <h3 className="text-heading-md font-serif font-semibold mb-4 group-hover:text-primary transition-colors duration-200 leading-tight">
          {project.title}
        </h3>

        <p className="text-body-md text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
          {project.shortDesc}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className={cn(
                "px-2.5 py-1 text-caption bg-secondary text-secondary-foreground rounded border border-border/50 font-sans",
                "hover:bg-primary/10 hover:text-primary transition-colors duration-200"
              )}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2.5 py-1 text-caption bg-secondary text-secondary-foreground rounded border border-border/50 font-sans">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-secondary/50 rounded-lg border border-border/50">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="text-center border-r border-border/50 last:border-0">
              <div className="text-heading-sm font-serif font-bold text-foreground">{metric.value}</div>
              <div className="text-caption text-muted-foreground font-sans uppercase tracking-wider">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-6 border-t border-border/50">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className={cn("focus-ring", "border-2 border-transparent hover:border-primary/50")}
          >
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-1.5" />
              Demo
            </a>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            asChild
            className={cn("focus-ring", "border-2 border-transparent hover:border-primary/50")}
          >
            <a href={project.links.repo} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 mr-1.5" />
              Code
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const categoryIcons: Record<string, React.ElementType> = {
  "Platform Engineering": Server,
  "AI/ML": Cpu,
  "Data Engineering": Database,
  "Backend": Globe,
  "Full-Stack": Users,
  "DevOps": Zap,
};