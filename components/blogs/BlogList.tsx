"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiArrowRight, FiCalendar, FiX } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string;
  stars?: number;
}

interface BlogListProps {
  initialBlogs: Blog[];
  hideSearch?: boolean;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default function BlogList({
  initialBlogs,
  hideSearch = false,
}: BlogListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return initialBlogs;
    return initialBlogs.filter((blog) => {
      const titleMatch = blog.title.toLowerCase().includes(query);
      const excerptMatch =
        blog.excerpt?.toLowerCase().includes(query) || false;
      return titleMatch || excerptMatch;
    });
  }, [initialBlogs, searchQuery]);

  return (
    <>
      {!hideSearch && (
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative group w-full max-w-md">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted group-focus-within:text-accent transition-colors">
              <FiSearch className="w-4 h-4" />
            </div>
            <input
              type="text"
              className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm text-foreground bg-card border border-border-primary rounded-full focus:border-accent/60 focus:outline-hidden transition-all placeholder:text-text-muted shadow-xs"
              placeholder="Search articles by title or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-foreground cursor-pointer"
                aria-label="Clear search"
              >
                <FiX className="w-4 h-4" />
              </button>
            )}
          </div>
          <span className="font-mono text-xs text-text-muted shrink-0">
            {filteredBlogs.length}{" "}
            {filteredBlogs.length === 1 ? "article" : "articles"}
          </span>
        </div>
      )}

      {filteredBlogs.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-2xl border border-border-primary bg-card/60">
          <p className="text-text-muted text-sm">
            No articles found matching &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            onClick={() => setSearchQuery("")}
            className="mt-4 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider bg-hover-bg text-foreground hover:bg-border-primary transition-colors cursor-pointer"
          >
            Clear search
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredBlogs.map((blog, index) => (
              <motion.div
                layout
                key={blog.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: EASE_EXPO,
                }}
              >
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="group relative flex flex-col h-full rounded-2xl border border-border-primary bg-card overflow-hidden hover:border-foreground/25 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Clean horizontal top accent sweep on hover */}
                  <span className="absolute top-0 inset-x-0 h-[2px] bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out z-20" />

                  {blog.cover_image_url && (
                    <div className="relative aspect-[16/10] bg-hover-bg overflow-hidden border-b border-border-primary/70">
                      <Image
                        src={blog.cover_image_url}
                        alt={blog.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}

                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <div className="flex items-center justify-between font-mono text-[11px] text-text-muted mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <FiCalendar className="w-3.5 h-3.5 text-accent" />
                        {formatDate(blog.published_at)}
                      </span>
                      {blog.stars !== undefined && blog.stars > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-medium">
                          <FaStar className="w-2.5 h-2.5" />
                          {blog.stars}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight leading-snug group-hover:text-accent transition-colors mb-2">
                      {blog.title}
                    </h3>

                    {blog.excerpt && (
                      <p className="text-xs sm:text-sm text-text-secondary line-clamp-3 leading-relaxed flex-1 mb-4">
                        {blog.excerpt}
                      </p>
                    )}

                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-text-muted group-hover:text-foreground mt-auto pt-4 border-t border-border-primary/60">
                      <span>Read article</span>
                      <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-accent" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
