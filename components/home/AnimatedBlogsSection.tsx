"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiCalendar } from "react-icons/fi";
import { FaStar } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";

export interface HomeBlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string;
  stars: number;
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

export default function AnimatedBlogsSection({
  blogs,
}: {
  blogs: HomeBlogItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Clean horizontal parallax drift for editorial divider band
  const bandX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const activeBlog = blogs[activeIndex] ?? blogs[0];

  return (
    <section
      id="blogs"
      ref={sectionRef}
      aria-label="Recent writings"
      className="relative w-full overflow-hidden py-8"
    >
      {/* Subtle Horizontal Parallax Divider Text */}
      <div
        className="pointer-events-none overflow-hidden mb-10 border-y border-border-primary/60 py-3 select-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: bandX }}
          className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.3em] text-text-muted/70 will-change-transform"
        >
          ENGINEERING NOTES • ARCHITECTURE • APPLIED AI • SOFTWARE CRAFT •
          ENGINEERING NOTES • ARCHITECTURE • APPLIED AI • SOFTWARE CRAFT •
        </motion.div>
      </div>

      <div className="w-full max-w-6xl mx-auto px-6 md:px-10">
        {/* Section Header */}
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
          <>
            {/* ── Desktop: Split Interactive Editorial Showcase ── */}
            <div className="hidden lg:grid grid-cols-12 gap-8 items-start">
              {/* Left: Sticky Animated Article Preview */}
              <div className="col-span-5 sticky top-28">
                <AnimatePresence mode="wait">
                  {activeBlog && (
                    <motion.div
                      key={activeBlog.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: EASE_EXPO }}
                      className="rounded-2xl border border-border-primary bg-card overflow-hidden"
                    >
                      <Link
                        href={`/blogs/${activeBlog.slug}`}
                        className="block relative aspect-[16/10] bg-hover-bg overflow-hidden border-b border-border-primary group"
                      >
                        {activeBlog.cover_image_url ? (
                          <Image
                            src={activeBlog.cover_image_url}
                            alt={activeBlog.title}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            sizes="440px"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-dot-matrix flex items-center justify-center">
                            <span className="font-serif-editorial italic text-5xl text-foreground/20">
                              {String(activeIndex + 1).padStart(2, "0")}
                            </span>
                          </div>
                        )}
                      </Link>

                      <div className="p-6">
                        <div className="flex items-center justify-between font-mono text-[11px] text-text-muted mb-3">
                          <span className="inline-flex items-center gap-1.5">
                            <FiCalendar className="w-3.5 h-3.5 text-accent" />
                            {formatDate(activeBlog.published_at)}
                          </span>
                          {activeBlog.stars > 0 && (
                            <span className="inline-flex items-center gap-1 text-amber-500 font-medium">
                              <FaStar className="w-3 h-3" />
                              {activeBlog.stars}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-semibold text-foreground tracking-tight mb-2.5 leading-snug">
                          {activeBlog.title}
                        </h3>

                        {activeBlog.excerpt && (
                          <p className="text-sm text-text-secondary line-clamp-3 leading-relaxed mb-5">
                            {activeBlog.excerpt}
                          </p>
                        )}

                        <Link
                          href={`/blogs/${activeBlog.slug}`}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase tracking-wider hover:opacity-90 transition-opacity group"
                        >
                          <span>Read article</span>
                          <FiArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right: Animated Horizontal-Sweep Article List */}
              <div className="col-span-7 flex flex-col divide-y divide-border-primary border-y border-border-primary">
                {blogs.map((blog, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <motion.div
                      key={blog.id}
                      initial={{ opacity: 0, x: 28 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.08,
                        ease: EASE_EXPO,
                      }}
                    >
                      <Link
                        href={`/blogs/${blog.slug}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onFocus={() => setActiveIndex(index)}
                        className="group relative flex items-start justify-between gap-6 py-7 px-4 -mx-2 rounded-xl transition-colors hover:bg-hover-bg/60"
                      >
                        {/* Active left bar indicator */}
                        {isActive && (
                          <motion.span
                            layoutId="home-blog-active-bar"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute left-0 top-5 bottom-5 w-[2px] bg-accent rounded-full"
                          />
                        )}

                        <div className="flex items-start gap-5 pl-2">
                          <span
                            className={`font-mono text-xs pt-1.5 tabular-nums transition-colors ${
                              isActive ? "text-accent font-semibold" : "text-text-muted"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <div>
                            <div className="flex items-center gap-3 font-mono text-[11px] text-text-muted mb-1.5">
                              <span>{formatDate(blog.published_at)}</span>
                              {blog.stars > 0 && (
                                <span className="inline-flex items-center gap-1 text-amber-500">
                                  <FaStar className="w-2.5 h-2.5" />
                                  {blog.stars}
                                </span>
                              )}
                            </div>

                            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors leading-snug">
                              {blog.title}
                            </h3>

                            {blog.excerpt && (
                              <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 mt-2 leading-relaxed max-w-xl">
                                {blog.excerpt}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="shrink-0 pt-2">
                          <span className="w-9 h-9 rounded-full border border-border-primary bg-card flex items-center justify-center text-text-muted group-hover:border-accent group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                            <FiArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ── Mobile / Tablet: Horizontal Staggered Editorial Cards ── */}
            <div className="lg:hidden flex flex-col gap-4">
              {blogs.map((blog, index) => (
                <motion.div
                  key={blog.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: EASE_EXPO,
                  }}
                >
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="group flex flex-col sm:flex-row gap-4 p-4 sm:p-5 rounded-2xl border border-border-primary bg-card hover:border-foreground/25 transition-colors"
                  >
                    {blog.cover_image_url && (
                      <div className="relative w-full sm:w-40 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-hover-bg shrink-0">
                        <Image
                          src={blog.cover_image_url}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 160px"
                        />
                      </div>
                    )}

                    <div className="flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between font-mono text-[11px] text-text-muted mb-1.5">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="text-accent">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>/</span>
                            <span>{formatDate(blog.published_at)}</span>
                          </span>
                          {blog.stars > 0 && (
                            <span className="inline-flex items-center gap-1 text-amber-500">
                              <FaStar className="w-2.5 h-2.5" />
                              {blog.stars}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-accent transition-colors leading-snug">
                          {blog.title}
                        </h3>
                        {blog.excerpt && (
                          <p className="text-xs text-text-secondary line-clamp-2 mt-1.5 leading-relaxed">
                            {blog.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent mt-3">
                        <span>Read article</span>
                        <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          /* Clean Empty-State Archive Card */
          <Reveal>
            <div className="rounded-2xl border border-border-primary bg-card p-10 sm:p-12 text-center">
              <div className="max-w-md mx-auto">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted block mb-3">
                  Editorial Archive
                </span>
                <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                  Engineering deep-dives, system architecture notes, and AI experiments are published in the blog archive.
                </p>
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-5 py-2.5 rounded-full border border-border-primary hover:border-foreground/30 hover:bg-hover-bg transition-colors"
                >
                  Visit blog archive
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
