"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, Tag, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const posts = [
  {
    id: "1",
    title: "Building a Telemetry Pipeline from Scratch: Lessons Learned",
    excerpt: "How we designed a Go-based observability pipeline processing 1B+ events/day with sub-5ms latency. Architecture decisions, trade-offs, and production realities.",
    coverImage: "/blog/telemetry-pipeline.jpg",
    publishedAt: "2024-11-15",
    readTime: "12 min",
    tags: ["Go", "OpenTelemetry", "Observability", "Architecture"],
    series: "Platform Engineering",
  },
  {
    id: "2",
    title: "Saga Pattern in Practice: Order Orchestration at Scale",
    excerpt: "Deep dive into implementing the saga pattern for distributed transactions in a high-throughput order management system. Compensation handling, idempotency, and monitoring.",
    coverImage: "/blog/saga-pattern.jpg",
    publishedAt: "2024-10-28",
    readTime: "15 min",
    tags: ["Java", "Spring Boot", "Kafka", "Microservices"],
    series: "Distributed Systems",
  },
  {
    id: "3",
    title: "From Monolith to Microservices: A Migration Playbook",
    excerpt: "Step-by-step guide to decomposing a legacy monolith into microservices. Strangler fig pattern, data migration strategies, and team organizational changes.",
    coverImage: "/blog/monolith-migration.jpg",
    publishedAt: "2024-09-20",
    readTime: "18 min",
    tags: ["Architecture", "Migration", "Java", "Kubernetes"],
    series: "Architecture",
  },
  {
    id: "4",
    title: "Data Quality Gates: Automating Trust in Your Pipeline",
    excerpt: "Implementing automated data quality validation in ETL pipelines. Schema evolution, anomaly detection, and compliance automation for LGPD/DSAR.",
    coverImage: "/blog/data-quality.jpg",
    publishedAt: "2024-08-12",
    readTime: "10 min",
    tags: ["Data Engineering", "ETL", "TypeScript", "Compliance"],
    series: "Data Engineering",
  },
];

export function BlogPreview() {
  return (
    <section id="blog" className="section">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <h2 className="text-display-md font-display font-bold mb-2">Engineering Blog</h2>
            <p className="text-body-lg text-muted-foreground">Deep dives into architecture, infrastructure, and hard-won lessons.</p>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <a href="/blog">View All Posts <ArrowRight className="h-4 w-4 ml-1" /></a>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <BlogCard post={post} />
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
            <a href="/blog">Read All Articles →</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function BlogCard({ post }: { post: typeof posts[0] }) {
  return (
    <Card className="h-full group relative overflow-hidden">
      <div className="relative aspect-video overflow-hidden rounded-t-xl mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
        {post.coverImage ? (
          <motion.img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ExternalLink className="h-16 w-16 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="badge badge-primary">{post.series}</span>
        </div>
      </div>

      <CardContent className="pt-0">
        <div className="flex items-center gap-3 mb-3 text-caption text-muted-foreground">
          <time dateTime={post.publishedAt}>
            <Calendar className="h-3.5 w-3.5 mr-1" />
            {new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </time>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h3 className="text-heading-sm font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-body-sm text-muted-foreground mb-5 line-clamp-3">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="px-2 py-1 text-caption bg-secondary text-secondary-foreground rounded">
              {tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="px-2 py-1 text-caption bg-secondary text-secondary-foreground rounded">
              +{post.tags.length - 3}
            </span>
          )}
        </div>

        <Button variant="ghost" size="sm" className="w-full justify-start" asChild>
          <a href={`/blog/${post.id}`}>
            Read Article
            <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}