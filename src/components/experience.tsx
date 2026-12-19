"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Briefcase, Building2, MapPin, Calendar, Code, Database, Server, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    id: "1",
    role: "Senior Backend Engineer",
    company: "Platform Engineering Team",
    location: "Remote (Global)",
    period: "2022 — Present",
    description: "Leading platform engineering initiatives for a distributed system handling 10M+ daily transactions. Built telemetry pipeline, API gateway, and developer platform from ground up.",
    achievements: [
      "Reduced deployment time from 45min to 3min via GitOps",
      "Built observability pipeline processing 1B+ events/day",
      "Designed multi-region disaster recovery (RPO < 1min)",
      "Mentored 6 engineers, 3 promoted to senior",
    ],
    technologies: ["Go", "Kubernetes", "Kafka", "OpenTelemetry", "Terraform", "ArgoCD"],
    type: "full-time",
  },
  {
    id: "2",
    role: "Staff Engineer - Data Platform",
    company: "FinTech Scale-up",
    location: "São Paulo, Brazil",
    period: "2020 — 2022",
    description: "Architected and led the data platform transformation. Migrated from monolithic ETL to modern streaming architecture with real-time analytics and ML feature store.",
    achievements: [
      "Reduced data latency from 24h to <5min",
      "Built self-serve analytics for 200+ users",
      "Implemented LGPD/DSAR compliance automation",
      "Established data contracts and governance",
    ],
    technologies: ["Java", "Spring Boot", "Kafka", "Flink", "PostgreSQL", "dbt", "Airflow"],
    type: "full-time",
  },
  {
    id: "3",
    role: "Senior Backend Engineer",
    company: "E-commerce Platform",
    location: "Remote (LATAM/EU)",
    period: "2018 — 2020",
    description: "Core member of the platform team building microservices for high-traffic marketplace. Focused on order management, inventory, and payment orchestration.",
    achievements: [
      "Redesigned order orchestration with saga pattern",
      "Achieved 99.99% uptime during Black Friday",
      "Migrated legacy monolith to microservices",
      "Built chaos engineering practice",
    ],
    technologies: ["Java", "Kotlin", "Kubernetes", "gRPC", "Cassandra", "Redis"],
    type: "full-time",
  },
  {
    id: "4",
    role: "Backend Engineer",
    company: "Digital Agency",
    location: "Rio de Janeiro, Brazil",
    period: "2016 — 2018",
    description: "Full-stack development for diverse clients across fintech, healthcare, and logistics. Built APIs, admin panels, and integration layers.",
    achievements: [
      "Delivered 15+ projects on time and budget",
      "Introduced automated testing and CI/CD",
      "Mentored 4 junior developers",
      "Built reusable component library",
    ],
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "AWS", "React"],
    type: "full-time",
  },
];

export function Experience() {
  return (
    <section id="experience" className="section bg-surface/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-display-md font-display font-bold mb-4">Experience</h2>
          <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Eight years building systems that scale, teams that grow, and platforms that empower.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-border -translate-x-1/2" />
          
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={cn("relative flex gap-8 mb-16", index % 2 === 0 ? "flex-row" : "flex-row-reverse")}
            >
              <div className={cn("flex-1 max-w-md", index % 2 === 0 ? "pr-8 text-right" : "pl-8")}>
                <div className="card-editorial h-full">
                  <div className="flex items-start gap-3 mb-4">
                    <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0", index % 2 === 0 ? "ml-auto" : "")}>
                      <Building2 className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-caption text-primary font-medium mb-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-caption text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-heading-md font-semibold mb-1">{exp.role}</h3>
                  <p className="text-body-md text-primary/80 font-medium mb-4">{exp.company}</p>
                  <p className="text-body-sm text-muted-foreground mb-5">{exp.type === "full-time" ? "Full-time" : "Contract"}</p>
                </div>
              </div>

              <div className="absolute left-1/2 top-8 w-4 h-4 rounded-full bg-primary border-4 bg-background -translate-x-1/2 z-10" />

              <div className={cn("flex-1 max-w-md", index % 2 === 0 ? "pl-8" : "pr-8 text-right")}>
                <div className="card-editorial h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <Code className="h-5 w-5 text-accent" />
                    <span className="text-caption text-accent font-medium">Key Achievements</span>
                  </div>
                  <ul className="space-y-3" role="list">
                    {exp.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.08, duration: 0.4 }}
                        className="flex items-start gap-3 text-body-sm text-muted-foreground"
                      >
                        <span className="flex-shrink-0 h-5 w-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold">
                          {i + 1}
                        </span>
                        <span>{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={cn("flex-1 max-w-md", index % 2 === 0 ? "pl-8" : "pr-8 text-right")}>
                <div className="card-editorial h-full mt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Server className="h-5 w-5 text-success" />
                    <span className="text-caption text-success font-medium">Technologies</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 text-caption bg-secondary text-secondary-foreground rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}