import Hero from "@/components/home/Hero";
import KineticMarquee from "@/components/home/KineticMarquee";
import HorizontalShowcase from "@/components/home/HorizontalShowcase";
import AnimatedBlogsSection from "@/components/home/AnimatedBlogsSection";
import { db } from "@/lib/db";
import { projects as projectsSchema, blogs as blogsSchema } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Reveal, Magnetic } from "@/components/motion/Reveal";

export const revalidate = 3600;

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  technologies: string[] | null;
  github_link: string | null;
  demo_link: string | null;
}

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string;
  stars: number;
}

async function getLatestProjects(): Promise<ProjectItem[]> {
  try {
    const result = await db
      .select({
        id: projectsSchema.id,
        title: projectsSchema.title,
        slug: projectsSchema.slug,
        excerpt: projectsSchema.excerpt,
        cover_image_url: projectsSchema.coverImageUrl,
        technologies: projectsSchema.technologies,
        github_link: projectsSchema.githubLink,
        demo_link: projectsSchema.demoLink,
      })
      .from(projectsSchema)
      .where(eq(projectsSchema.isPublished, true))
      .orderBy(desc(projectsSchema.publishedAt))
      .limit(6);
    return result as unknown as ProjectItem[];
  } catch {
    return [];
  }
}

async function getLatestBlogs(): Promise<BlogItem[]> {
  try {
    const result = await db
      .select({
        id: blogsSchema.id,
        title: blogsSchema.title,
        slug: blogsSchema.slug,
        excerpt: blogsSchema.excerpt,
        cover_image_url: blogsSchema.coverImageUrl,
        published_at: blogsSchema.publishedAt,
        stars: blogsSchema.stars,
      })
      .from(blogsSchema)
      .where(eq(blogsSchema.isPublished, true))
      .orderBy(desc(blogsSchema.publishedAt))
      .limit(4);
    return result as unknown as BlogItem[];
  } catch {
    return [];
  }
}

export default async function Home() {
  const [projects, blogs] = await Promise.all([
    getLatestProjects(),
    getLatestBlogs(),
  ]);

  return (
    <main className="flex flex-col flex-1 pb-24">
      {/* Hero Section */}
      <Hero />

      {/* Velocity-Reactive Dual-Track Horizontal Marquee */}
      <KineticMarquee />

      {/* Unified Horizontal Projects Section (Sticky Rail on Desktop / Swipe Track on Mobile) */}
      <HorizontalShowcase projects={projects} />

      {/* Animated Editorial Writings Section */}
      <AnimatedBlogsSection blogs={blogs} />

      {/* Collaboration Callout Banner */}
      <div className="w-full max-w-6xl mx-auto px-6 md:px-10 mt-16 md:mt-20">
        <Reveal>
          <div className="relative rounded-3xl border border-border-primary bg-card p-8 sm:p-12 md:p-14 overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-25"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>03 / Let&apos;s Connect</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl md:text-[2.65rem] font-bold tracking-[-0.03em] text-foreground mb-3 leading-[1.08]">
                  Have an ambitious product in mind?{" "}
                  <span className="font-serif-editorial italic font-normal text-accent">
                    Let&apos;s build it.
                  </span>
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Always open to discussing full-stack engineering, AI system design, and high-craft product collaborations.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Magnetic>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity group"
                  >
                    <span>Get in Touch</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Magnetic>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium border border-border-primary bg-background hover:bg-hover-bg text-foreground transition-colors"
                >
                  View Resume
                  <FiArrowUpRight className="w-4 h-4 opacity-70" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
