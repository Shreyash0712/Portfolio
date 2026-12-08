import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { db } from "@/lib/db";
import { blogs as blogsSchema } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import ContentWithToc from "@/components/ContentWithToc";
import BlogInteractions from "@/components/blogs/BlogInteractions";
import BlogStarInteraction from "@/components/blogs/BlogStarInteraction";
import { Reveal } from "@/components/motion/Reveal";
import { FiArrowLeft } from "react-icons/fi";

export const revalidate = 3600;

interface Comment {
  name: string;
  comment: string;
  createdAt: string;
}

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  published_at: string;
  stars: number;
  comments: Comment[];
}

interface Props {
  params: Promise<{ slug: string }>;
}

async function getBlog(slug: string): Promise<Blog | null> {
  try {
    const result = await db
      .select({
        id: blogsSchema.id,
        title: blogsSchema.title,
        slug: blogsSchema.slug,
        excerpt: blogsSchema.excerpt,
        content: blogsSchema.content,
        cover_image_url: blogsSchema.coverImageUrl,
        published_at: blogsSchema.publishedAt,
        stars: blogsSchema.stars,
        comments: blogsSchema.comments,
      })
      .from(blogsSchema)
      .where(and(eq(blogsSchema.slug, slug), eq(blogsSchema.isPublished, true)));
    if (result.length === 0) return null;
    return result[0] as unknown as Blog;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: "Not Found" };
  return {
    title: `${blog.title} | Shreyash Swami`,
    description: blog.excerpt ?? undefined,
    openGraph: {
      title: blog.title,
      description: blog.excerpt || undefined,
      images: blog.cover_image_url ? [blog.cover_image_url] : [],
      type: "article",
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlog(slug);

  if (!blog) notFound();

  return (
    <main className="flex flex-col flex-1 px-6 pb-24 pt-8 md:px-10">
      <div className="max-w-3xl mx-auto w-full">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted hover:text-accent transition-colors mb-10 group"
        >
          <FiArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
          All posts
        </Link>

        <Reveal>
          <header className="mb-10 pb-8 border-b border-border-primary">
            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-text-muted tabular-nums mb-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <time>{formatDate(blog.published_at)}</time>
              </div>
              <BlogStarInteraction
                slug={blog.slug}
                initialStars={blog.stars ?? 0}
              />
            </div>

            <h1 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground leading-[1.12] tracking-tight">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="mt-5 text-base sm:text-lg text-text-secondary leading-relaxed">
                {blog.excerpt}
              </p>
            )}
          </header>
        </Reveal>

        {blog.cover_image_url && (
          <Reveal delay={0.1}>
            <div className="relative w-full aspect-[16/8] rounded-2xl overflow-hidden mb-12 bg-footer-bg border border-border-primary shadow-sm">
              <Image
                src={blog.cover_image_url}
                alt={blog.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          </Reveal>
        )}

        <ContentWithToc
          html={blog.content}
          className="prose prose-gray dark:prose-invert max-w-none text-text-secondary prose-headings:text-foreground prose-strong:text-foreground prose-a:text-foreground hover:prose-a:text-accent"
        />

        <BlogInteractions
          slug={blog.slug}
          initialComments={blog.comments ?? []}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: blog.title,
              description: blog.excerpt || undefined,
              image: blog.cover_image_url ? [blog.cover_image_url] : undefined,
              datePublished: blog.published_at,
              author: [
                {
                  "@type": "Person",
                  name: "Shreyash Swami",
                  url: process.env.NEXTAUTH_URL,
                },
              ],
            }),
          }}
        />
      </div>
    </main>
  );
}
