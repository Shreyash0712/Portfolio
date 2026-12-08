import Link from "next/link";
import { db } from "@/lib/db";
import {
  projects as projectsSchema,
  blogs as blogsSchema,
  socials as socialsSchema,
} from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { SocialIcon } from "@/components/SocialIcons";
import { FiArrowUpRight, FiArrowUp } from "react-icons/fi";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Resume", href: "/resume" },
];

const MAX_ITEMS = 4;

interface SlimItem {
  title: string;
  slug: string;
}

async function getPublishedProjects(): Promise<SlimItem[]> {
  try {
    const rows = await db
      .select({ title: projectsSchema.title, slug: projectsSchema.slug })
      .from(projectsSchema)
      .where(eq(projectsSchema.isPublished, true))
      .orderBy(desc(projectsSchema.publishedAt))
      .limit(6);
    return rows as SlimItem[];
  } catch {
    return [];
  }
}

async function getPublishedBlogs(): Promise<SlimItem[]> {
  try {
    const rows = await db
      .select({ title: blogsSchema.title, slug: blogsSchema.slug })
      .from(blogsSchema)
      .where(eq(blogsSchema.isPublished, true))
      .orderBy(desc(blogsSchema.publishedAt))
      .limit(6);
    return rows as SlimItem[];
  } catch {
    return [];
  }
}

async function getSocials() {
  try {
    const rows = await db
      .select({ name: socialsSchema.name, url: socialsSchema.url })
      .from(socialsSchema)
      .orderBy(socialsSchema.displayOrder);
    return rows as { name: string; url: string }[];
  } catch {
    return [];
  }
}

export default async function Footer() {
  const [projects, blogs, socials] = await Promise.all([
    getPublishedProjects(),
    getPublishedBlogs(),
    getSocials(),
  ]);

  const visibleProjects = projects.slice(0, MAX_ITEMS);
  const visibleBlogs = blogs.slice(0, MAX_ITEMS);

  return (
    <footer className="relative w-full bg-footer-bg border-t border-border-primary mt-auto overflow-hidden">
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-35"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10 pt-16 pb-12">
        {/* Top Studio Statement Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-12 border-b border-border-primary">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-primary bg-card/80 text-[11px] font-mono uppercase tracking-[0.16em] text-text-muted mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Open to interesting problems
            </div>
            <Link href="/" className="block group">
              <span className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-foreground">
                Shreyash{" "}
                <span className="font-serif-editorial italic font-normal text-accent group-hover:underline decoration-1 underline-offset-8">
                  Swami
                </span>
              </span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Start a conversation
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-border-primary bg-card/70 hover:bg-hover-bg text-text-secondary hover:text-foreground transition-colors"
            >
              Top
              <FiArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Main Directory Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 mb-14">
          {/* Bio + Socials */}
          <div className="flex flex-col items-start gap-4">
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted">
              00 / Studio
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed max-w-xs">
              Full-stack engineer crafting resilient web systems, interactive UI architecture, and applied AI tooling.
            </p>
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-1">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl border border-border-primary bg-card/80 hover:border-accent/60 hover:bg-hover-bg text-text-secondary hover:text-foreground transition-all"
                    title={social.name}
                    aria-label={social.name}
                  >
                    <SocialIcon name={social.name} className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">
              01 / Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {pageLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-foreground transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-border-primary group-hover:bg-accent transition-colors" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Selected Projects */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">
              02 / Selected Work
            </h4>
            {visibleProjects.length === 0 ? (
              <p className="text-xs text-text-muted">Repositories &amp; case studies</p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {visibleProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs text-text-secondary hover:text-foreground transition-colors line-clamp-1"
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline underline-offset-4"
                  >
                    All projects
                    <FiArrowUpRight className="w-3 h-3" />
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {/* Recent Writings */}
          <div>
            <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-4">
              03 / Writings
            </h4>
            {visibleBlogs.length === 0 ? (
              <p className="text-xs text-text-muted">Engineering notes coming soon</p>
            ) : (
              <ul className="flex flex-col gap-2.5">
                {visibleBlogs.map((blog) => (
                  <li key={blog.slug}>
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="text-xs text-text-secondary hover:text-foreground transition-colors line-clamp-1"
                    >
                      {blog.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/blogs"
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline underline-offset-4"
                  >
                    All articles
                    <FiArrowUpRight className="w-3 h-3" />
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Legal & Meta Bar */}
        <div className="pt-6 border-t border-border-primary/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-text-muted">
          <p>
            &copy; {new Date().getFullYear()} Shreyash Swami. Engineered with Next.js &amp; Motion.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap" className="hover:text-foreground transition-colors">
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
            <Link href="/resume" className="hover:text-foreground transition-colors">
              Resume
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
