"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, Code, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

type FooterLink = { label: string; href: string; external?: boolean };

export function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation: Record<string, FooterLink[]> = {
    Portfolio: [
      { label: "Projects", href: "#projects" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
    ],
    Connect: [
      { label: "GitHub", href: "https://github.com/Getsuga01", external: true },
      { label: "Twitter", href: "https://twitter.com/getsuga01", external: true },
      { label: "LinkedIn", href: "https://linkedin.com/in/getsuga01", external: true },
      { label: "Email", href: "mailto:hello@getsuga01.dev" },
    ],
    Resources: [
      { label: "Open Source", href: "https://github.com/Getsuga01?tab=repositories", external: true },
      { label: "Talks", href: "#", external: false },
      { label: "Mentoring", href: "#", external: false },
    ],
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/Getsuga01", label: "GitHub" },
    { icon: Twitter, href: "https://twitter.com/getsuga01", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/in/getsuga01", label: "LinkedIn" },
    { icon: Mail, href: "mailto:hello@getsuga01.dev", label: "Email" },
  ];

  return (
    <footer className="relative border-t border-border/50 bg-surface/30">
      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Code className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-heading-md">Getsuga01</span>
            </div>
            <p className="text-body-md text-muted-foreground max-w-xs mb-6">
              Senior Backend Engineer building distributed systems, platform infrastructure, and AI/ML production systems. 11 production-grade projects.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="flex items-center justify-center h-10 w-10 rounded-lg glass text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-fast"
                  aria-label={social.label}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(navigation).map(([category, links], index) => (
            <motion.nav
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <h4 className="font-semibold text-foreground mb-4">{category}</h4>
              <ul className="space-y-3" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-body-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                      <span className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/50"
        >
          <p className="text-body-sm text-muted-foreground">
            © {currentYear} Getsuga01. Built with <Heart className="h-3.5 w-3.5 text-editorial-red inline" /> using Next.js, TypeScript, and Tailwind CSS.
          </p>
          <div className="flex items-center gap-6 text-body-sm text-muted-foreground">
            <span>Next.js 15</span>
            <span>TypeScript</span>
            <span>Tailwind CSS</span>
            <span>Sanity CMS</span>
            <span>Prisma</span>
            <span>PostgreSQL</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}