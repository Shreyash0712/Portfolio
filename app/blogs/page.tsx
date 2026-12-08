import type { Metadata } from "next";
import { db } from "@/lib/db";
import { blogs as blogsSchema } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import PageHeader from "@/components/layout/PageHeader";
import BlogList from "@/components/blogs/BlogList";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blogs | Shreyash Swami",
  description:
    "Articles and thoughts on backend engineering, AI, and software development.",
};

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string;
  stars: number;
}

async function getBlogs(): Promise<Blog[]> {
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
      .orderBy(desc(blogsSchema.publishedAt));
    return result as unknown as Blog[];
  } catch {
    return [];
  }
}

export default async function BlogsPage() {
  const blogs = await getBlogs();

  return (
    <main className="flex-1 px-6 md:px-10 pb-24">
      <div className="max-w-6xl mx-auto">
        <PageHeader
          eyebrow="02 / Editorial"
          title="Writings"
          subtitle="Notes on systems engineering, AI architecture, and frontend craft."
        />
        {blogs.length === 0 ? (
          <div className="rounded-2xl border border-border-primary bg-card/60 p-12 text-center">
            <p className="text-text-muted text-sm">
              No articles published yet. Check back soon.
            </p>
          </div>
        ) : (
          <BlogList initialBlogs={blogs} />
        )}
      </div>
    </main>
  );
}
