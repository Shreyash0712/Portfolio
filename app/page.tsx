import Hero from "@/components/home/Hero";
import KineticMarquee from "@/components/home/KineticMarquee";
import HorizontalShowcase from "@/components/home/HorizontalShowcase";
import { db } from "@/lib/db";
import { projects as projectsSchema, blogs as blogsSchema } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import Link from "next/link";
import ProjectList from "@/components/projects/ProjectList";
import BlogList from "@/components/blogs/BlogList";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { Reveal, SpotlightCard, Magnetic } from "@/components/motion/Reveal";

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
      .limit(4);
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
      .limit(3);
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

  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="flex flex-col flex-1 pb-24">
      {/* Hero Section */}
      <Hero />

      {/* Velocity-Reactive Dual-Track Horizontal Marquee */}
      <KineticMarquee />

      {/* Scroll-Driven Horizontal Showcase (Sticky Rail on Desktop / Swipe Carousel on Mobile) */}
      <HorizontalShowcase projects={projects} />

      {/* Structured Main Content Sections */}
      <div className="w-full max-w-6xl mx-auto px-6 md:px-10 flex flex-col gap-24 mt-12 md:mt-20">
        {/* Featured Projects Section */}
        <section id="projects" className="flex flex-col">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-5 border-b border-border-primary gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>01 / Selected Work</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-foreground">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-accent transition-colors group"
            >
              <span>View all projects</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          {featuredProjects.length > 0 ? (
            <ProjectList initialProjects={featuredProjects} hideSearch />
          ) : (
            <Reveal>
              <SpotlightCard className="p-10 sm:p-12 text-center glass-panel">
                <div className="relative z-10 max-w-md mx-auto">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted block mb-3">
                    Live Feed Offline
                  </span>
                  <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                    Project entries load dynamically from the connected database. Browse open-source work directly on GitHub in the meantime.
                  </p>
                  <Link
                    href="https://github.com/Shreyash0712"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Browse GitHub Repositories
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          )}
        </section>

        {/* Recent Writings / Blog Section */}
        <section id="blogs" className="flex flex-col">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-5 border-b border-border-primary gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>02 / Notes &amp; Insights</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-foreground">
                Recent Writings
              </h2>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-accent transition-colors group"
            >
              <span>Read all articles</span>
              <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          {blogs.length > 0 ? (
            <BlogList initialBlogs={blogs} hideSearch />
          ) : (
            <Reveal>
              <SpotlightCard className="p-10 sm:p-12 text-center glass-panel">
                <div className="relative z-10 max-w-md mx-auto">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted block mb-3">
                    Editorial Archive
                  </span>
                  <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                    Engineering deep-dives, system architecture notes, and AI experiments are published in the blog archive.
                  </p>
                  <Link
                    href="/blogs"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-5 py-2.5 rounded-full border border-border-primary hover:border-accent/60 hover:bg-hover-bg transition-colors"
                  >
                    Visit blog archive
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          )}
        </section>

        {/* Collaboration Callout Banner */}
        <Reveal>
          <SpotlightCard className="relative rounded-3xl p-8 sm:p-12 md:p-14 glass-panel overflow-hidden">
            {/* Ambient accent glow */}
            <div
              className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-accent/15 blur-[90px]"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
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
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium border border-border-primary bg-card/60 hover:bg-hover-bg text-foreground transition-colors"
                >
                  View Resume
                  <FiArrowUpRight className="w-4 h-4 opacity-70" />
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </main>
  );
}
