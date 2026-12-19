"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Image } from "next/image";
import { Award, Code, GraduationCap, Briefcase, Heart, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const highlights = [
  { icon: Code, value: "11", label: "Production Projects" },
  { icon: Award, value: "5", label: "Languages Mastered" },
  { icon: Briefcase, value: "8+", label: "Years Experience" },
  { icon: Globe, value: "3", label: "Continents Worked" },
];

const values = [
  {
    title: "Systems Thinking",
    description: "Design for failure, optimize for operability. Every decision considers the full lifecycle.",
  },
  {
    title: "Developer Experience",
    description: "Internal tools should be as polished as customer products. DX is a force multiplier.",
  },
  {
    title: "Pragmatic Innovation",
    description: "Choose boring technology unless the problem demands otherwise. Innovation with purpose.",
  },
  {
    title: "Knowledge Sharing",
    description: "Document decisions, mentor actively, build communities. Teams win, not individuals.",
  },
];

export function About() {
  return (
    <section id="about" className="section bg-surface/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                <div className="relative h-full w-full flex items-center justify-center">
                  <Code className="h-32 w-32 text-muted-foreground/20" />
                </div>
              </div>
              <motion.div
                className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 p-6 lg:p-8 glass-elevated rounded-xl max-w-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-caption text-muted-foreground">Core Philosophy</p>
                    <p className="font-semibold text-foreground">Code with Empathy</p>
                  </div>
                </div>
                <p className="text-body-sm text-muted-foreground">
                  Every system I build starts with understanding the humans who will use, maintain, and operate it.
                </p>
              </motion.div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <span className="text-caption text-primary font-medium">About Me</span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="text-display-md font-display font-bold mt-2 mb-6 text-balance"
                >
                  Building Platforms That <span className="gradient-text">Empower Developers</span>
                </motion.h2>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="prose prose-muted max-w-none"
              >
                <p className="text-body-lg text-muted-foreground mb-6 leading-relaxed">
                  I'm a Senior Backend Engineer with 8+ years building distributed systems, platform infrastructure, and AI/ML production systems. 
                  My work spans financial services, e-commerce, and developer tooling across three continents.
                </p>
                <p className="text-body-md text-muted-foreground mb-6 leading-relaxed">
                  I specialize in the intersection of backend engineering and developer experience — building platforms, 
                  pipelines, and tools that make other engineers more productive. From API gateways handling millions of 
                  requests to telemetry pipelines processing billions of events, I focus on systems that are observable, 
                  operable, and a joy to work with.
                </p>
                <p className="text-body-md text-muted-foreground leading-relaxed">
                  Beyond code, I'm passionate about knowledge sharing. I've built a catalog of 341 AI skills, 
                  mentor engineers through structured programs, and believe the best technical decisions come from 
                  diverse perspectives and psychological safety.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="grid grid-cols-2 gap-4"
              >
                {highlights.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.08, duration: 0.5 }}
                    className="text-center p-4 bg-secondary/50 rounded-lg"
                  >
                    <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                    <div className="text-display-sm font-display font-bold text-foreground">{stat.value}</div>
                    <div className="text-caption text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <h3 className="text-display-sm font-display font-bold text-center mb-12">Engineering Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card-editorial text-center"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary mx-auto mb-4 flex items-center justify-center">
                  <Code className="h-6 w-6" />
                </div>
                <h4 className="text-heading-sm font-semibold mb-2">{value.title}</h4>
                <p className="text-body-sm text-muted-foreground">{value.description}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}