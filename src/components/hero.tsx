"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Github, Twitter, Linkedin, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRevealOnMount } from "@/lib/gsap";

export function Hero() {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useRevealOnMount(h1Ref, {
    duration: 1,
    delay: 0.2,
    ease: [0.25, 0.46, 0.45, 0.94],
    y: 40,
    opacity: 0,
  });

  useRevealOnMount(subRef, {
    duration: 1,
    delay: 0.4,
    ease: [0.25, 0.46, 0.45, 0.94],
    y: 30,
    opacity: 0,
  });

  useRevealOnMount(ctaRef, {
    duration: 1,
    delay: 0.6,
    ease: [0.25, 0.46, 0.45, 0.94],
    y: 30,
    opacity: 0,
  });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-accent/3" />
      <div className="absolute inset-0 opacity-[0.02] paper" />

      {/* Editorial accent rules */}
      <div className="absolute top-8 left-8 w-1/3 h-[1px] bg-border" />
      <div className="absolute bottom-8 right-8 w-1/3 h-[1px] bg-border" />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

      <motion.div
        className="relative container-custom px-4 md:px-8 lg:px-16 xl:px-20 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-10 border border-border/50"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-caption text-foreground font-serif tracking-tight uppercase">
              Available for opportunities
            </span>
          </motion.div>

          <motion.div ref={h1Ref} className="relative mb-8">
            <h1 className="text-display-xl font-serif font-bold tracking-tight mb-6 text-balance leading-[0.95]">
              Senior Backend Engineer{" "}
              <br />
              <span className="gradient-text font-serif">Distributed Systems & Platform Engineering</span>
            </h1>
            <div className="absolute -bottom-1 left-0 w-full h-[1px] bg-primary/30" />
          </motion.div>

          <motion.p ref={subRef} className="text-body-xl text-muted-foreground max-w-3xl mx-auto mb-12 text-pretty leading-relaxed">
            Building scalable platforms, AI/ML production systems, and developer tools.
            <br />
            11 production-grade projects across Java, Go, TypeScript, and Python.
          </motion.p>

          <motion.div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="xl" className="group" asChild>
              <a href="#projects">
                <span>View Projects</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button variant="editorial" size="xl" asChild>
              <a href="#contact">Get In Touch</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6"
          >
            <SocialLink icon={Github} href="https://github.com/Getsuga01" label="GitHub" />
            <SocialLink icon={Twitter} href="https://twitter.com/getsuga01" label="Twitter" />
            <SocialLink icon={Linkedin} href="https://linkedin.com/in/getsuga01" label="LinkedIn" />
            <SocialLink icon={Mail} href="mailto:hello@getsuga01.dev" label="Email" />
          </motion.div>
        </div>
      </motion.div>

      <ScrollIndicator />
    </section>
  );
}

function SocialLink({ icon: Icon, href, label }: { icon: React.ComponentType<{ className?: string }>; href: string; label: string }) {
  return (
    <motion.a
      href={href}
      className={cn(
        "flex items-center gap-2 px-4 py-2 glass rounded-full border border-border/50 text-body-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors duration-fast focus-ring",
        "border-2 border-transparent hover:border-primary/50"
      )}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02, y: -2 }}
      aria-label={label}
    >
      <Icon className="h-4 w-4" />
      <span className="hidden sm:inline font-sans">{label}</span>
    </motion.a>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/50"
      animate={{ y: [0, 12, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className="text-caption tracking-wider font-sans">Scroll</span>
      <div className="w-0.5 h-6 bg-border" />
    </motion.div>
  );
}
