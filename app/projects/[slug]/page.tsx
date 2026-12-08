import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { projects as projectsSchema } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import type { Metadata } from "next";
import ContentWithToc from "@/components/ContentWithToc";
import { Reveal } from "@/components/motion/Reveal";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa6";

export const revalidate = 3600;

interface Project {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  technologies: string[] | null;
  github_link: string | null;
  demo_link: string | null;
  published_at: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getProject(slug: string): Promise<Project | null> {
  try {
    const result = await db
      .select({
        id: projectsSchema.id,
        title: projectsSchema.title,
        slug: projectsSchema.slug,
        excerpt: projectsSchema.excerpt,
        content: projectsSchema.content,
        cover_image_url: projectsSchema.coverImageUrl,
        technologies: projectsSchema.technologies,
        github_link: projectsSchema.githubLink,
        demo_link: projectsSchema.demoLink,
        published_at: projectsSchema.publishedAt,
      })
      .from(projectsSchema)
      .where(
        and(eq(projectsSchema.slug, slug), eq(projectsSchema.isPublished, true))
      );

    if (result.length === 0) return null;
    return result[0] as unknown as Project;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Shreyash Swami`,
    description: project.excerpt || `Read about my project ${project.title}`,
    openGraph: {
      title: project.title,
      description: project.excerpt || undefined,
      images: project.cover_image_url ? [project.cover_image_url] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const publishedDate = new Date(project.published_at).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
    }
  );

  return (
    <main className="flex-1">
      <article className="max-w-4xl mx-auto px-6 md:px-10 py-10 md:py-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-accent transition-colors mb-8 md:mb-12 group"
        >
          <FiArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          Back to Projects
        </Link>

        <Reveal>
          <header className="mb-10 md:mb-14">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <time className="font-mono text-xs uppercase tracking-wider text-text-secondary bg-card border border-border-primary px-3 py-1 rounded-full">
                {publishedDate}
              </time>
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.04] tracking-[-0.03em] mb-6">
              {project.title}
            </h1>

            {project.excerpt && (
              <p className="text-base md:text-xl text-text-secondary leading-relaxed max-w-3xl mb-8">
                {project.excerpt}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 border-y border-border-primary">
              <div className="flex flex-wrap gap-2">
                {project.technologies?.map((tech, i) => (
                  <span
                    key={i}
                    className="font-mono text-[11px] uppercase tracking-wider text-text-secondary bg-card border border-border-primary px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {project.github_link && (
                  <a
                    href={project.github_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-foreground bg-card border border-border-primary hover:border-accent/60 px-4 py-2.5 rounded-full transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {project.demo_link && (
                  <a
                    href={project.demo_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary-foreground bg-primary hover:opacity-90 px-4 py-2.5 rounded-full transition-opacity"
                  >
                    Live Demo
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </header>
        </Reveal>

        {project.cover_image_url && (
          <Reveal delay={0.1}>
            <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden bg-footer-bg mb-12 md:mb-16 border border-border-primary shadow-sm">
              <Image
                src={project.cover_image_url}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
              />
            </div>
          </Reveal>
        )}

        <ContentWithToc
          html={project.content}
          className="prose prose-gray dark:prose-invert prose-lg max-w-none text-text-secondary
            prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground prose-strong:text-foreground
            prose-a:text-foreground prose-a:underline-offset-4 hover:prose-a:text-accent
            prose-img:rounded-2xl prose-img:border prose-img:border-border-primary prose-img:shadow-sm"
        />

        {/* Schema Markup for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: project.title,
              description: project.excerpt || undefined,
              image: project.cover_image_url
                ? [project.cover_image_url]
                : undefined,
              datePublished: project.published_at,
              author: {
                "@type": "Person",
                name: "Shreyash Swami",
                url: process.env.NEXTAUTH_URL,
              },
            }),
          }}
        />
      </article>
    </main>
  );
}
