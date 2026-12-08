import Link from "next/link";
import { db } from "@/lib/db";
import { projects as projectsSchema, blogs as blogsSchema } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import { SpotlightCard } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Sitemap | Shreyash Swami",
  description: "A directory of all pages on the website.",
};

export const dynamic = "force-dynamic";

export default async function SitemapPage() {
  let projects: { title: string; slug: string }[] = [];
  let blogs: { title: string; slug: string }[] = [];

  try {
    projects = await db
      .select({ title: projectsSchema.title, slug: projectsSchema.slug })
      .from(projectsSchema)
      .where(eq(projectsSchema.isPublished, true))
      .orderBy(desc(projectsSchema.publishedAt));
  } catch {
    projects = [];
  }

  try {
    blogs = await db
      .select({ title: blogsSchema.title, slug: blogsSchema.slug })
      .from(blogsSchema)
      .where(eq(blogsSchema.isPublished, true))
      .orderBy(desc(blogsSchema.publishedAt));
  } catch {
    blogs = [];
  }

  const staticPages = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/contact" },
    { label: "Resume", href: "/resume" },
  ];

  return (
    <main className="flex-1 px-6 md:px-10 pb-24">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          eyebrow="Directory"
          title="Sitemap"
          subtitle="A structured index of every route and published entry across the portfolio."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SpotlightCard className="p-6 glass-panel">
            <div className="relative z-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted mb-5 pb-3 border-b border-border-primary">
                01 / Main Pages
              </h2>
              <ul className="flex flex-col gap-3">
                {staticPages.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="text-sm text-text-secondary hover:text-accent transition-colors flex items-center gap-2 group"
                    >
                      <span className="text-text-muted group-hover:text-accent font-mono text-xs">
                        /
                      </span>
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6 glass-panel">
            <div className="relative z-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted mb-5 pb-3 border-b border-border-primary">
                02 / Projects
              </h2>
              {projects.length === 0 ? (
                <p className="text-text-muted italic text-xs">
                  No projects published yet.
                </p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-sm text-text-secondary hover:text-accent transition-colors flex items-center gap-2 group"
                      >
                        <span className="text-text-muted group-hover:text-accent font-mono text-xs">
                          /
                        </span>
                        <span className="line-clamp-1">{project.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6 glass-panel">
            <div className="relative z-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-text-muted mb-5 pb-3 border-b border-border-primary">
                03 / Blog Posts
              </h2>
              {blogs.length === 0 ? (
                <p className="text-text-muted italic text-xs">
                  No blog posts published yet.
                </p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {blogs.map((blog) => (
                    <li key={blog.slug}>
                      <Link
                        href={`/blogs/${blog.slug}`}
                        className="text-sm text-text-secondary hover:text-accent transition-colors flex items-center gap-2 group"
                      >
                        <span className="text-text-muted group-hover:text-accent font-mono text-xs">
                          /
                        </span>
                        <span className="line-clamp-1">{blog.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </main>
  );
}
