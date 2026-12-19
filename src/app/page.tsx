import { Metadata } from "next";
import { Hero } from "@/components/hero";
import { FeaturedProjects } from "@/components/featured-projects";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { BlogPreview } from "@/components/blog-preview";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Senior Backend Engineer",
  description: "Distributed Systems • Platform Engineering • AI/ML Production • 11 Production-Grade Projects",
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedProjects />
      <About />
      <Skills />
      <Experience />
      <BlogPreview />
      <CTA />
      <Footer />
    </main>
  );
}