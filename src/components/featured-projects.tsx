"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, ExternalLink, Star, Database, Server, Cpu, Globe, Users, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

const categoryIcons = {
  "Platform Engineering": Server,
  "AI/ML": Cpu,
  "Data Engineering": Database,
  "Backend": Globe,
  "Full-Stack": Users,
  "DevOps": Zap,
};

export function FeaturedProjects() {
  return (
    <section id="projects" className="section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <h2 className="text-display-md font-display font-bold mb-2">Featured Projects</h2>
            <p className="text-body-lg text-muted-foreground">Production-grade systems solving real engineering challenges</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <a href="/projects">View All Projects <ArrowRight className="h-4 w-4 ml-1" /></a>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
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
    <Card className="h-full group relative overflow-hidden">
      <div className="relative aspect-video overflow-hidden rounded-t-xl mb-4">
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
        <div className="absolute top-3 left-3">
          <span className="badge badge-primary">{project.category}</span>
        </div>
        {project.featured && (
          <div className="absolute top-3 right-3">
            <span className="badge badge-accent">Featured</span>
          </div>
        )}
      </div>

      <CardContent className="pt-0">
        <div className="flex items-center gap-2 mb-3">
          <Icon className="h-4 w-4 text-primary" />
          <span className="text-caption text-primary font-medium">{project.category}</span>
        </div>

        <h3 className="text-heading-md font-semibold mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-body-md text-muted-foreground mb-5 line-clamp-3">
          {project.shortDesc}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="px-2 py-1 text-caption bg-secondary text-secondary-foreground rounded">
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2 py-1 text-caption bg-secondary text-secondary-foreground rounded">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-5 p-4 bg-secondary/50 rounded-lg">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <div className="text-heading-sm font-bold text-foreground">{metric.value}</div>
              <div className="text-caption text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-1.5" />
              Demo
            </a>
          </Button>
          <Button variant="ghost" size="sm" asChild>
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

const categoryIcons = {
  "Platform Engineering": Server,
  "AI/ML": Cpu,
  "Data Engineering": Database,
  "Backend": Globe,
  "Full-Stack": Users,
  "DevOps": Zap,
};