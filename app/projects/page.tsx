import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { projects as projectsSchema } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import PageHeader from "@/components/layout/PageHeader";
import ProjectList from "@/components/projects/ProjectList";
import { FiArrowUpRight } from "react-icons/fi";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Projects | Shreyash Swami",
  description: "A collection of things I've built.",
};

interface Project {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  technologies: string[] | null;
  github_link: string | null;
  demo_link: string | null;
}

async function getProjects(): Promise<Project[]> {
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
      .orderBy(desc(projectsSchema.publishedAt));
    return result as unknown as Project[];
  } catch {
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="flex-1 px-6 md:px-10 pb-24">
      <div className="max-w-6xl mx-auto">
        <PageHeader
          eyebrow="01 / Selected Work"
          title="Projects"
          subtitle="Production applications, developer tools, and full-stack experiments."
        >
          <Link
            href="https://github.com/Shreyash0712"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-border-primary bg-card hover:border-accent/60 text-foreground transition-colors"
          >
            GitHub Profile
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </PageHeader>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-border-primary bg-card/60 p-12 text-center">
            <p className="text-text-muted text-sm mb-4">
              No projects loaded yet. Check back soon or explore repositories on GitHub.
            </p>
            <Link
              href="https://github.com/Shreyash0712"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline"
            >
              Visit GitHub
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <ProjectList initialProjects={projects} />
        )}
      </div>
    </main>
  );
}
