"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { FiArrowUpRight, FiArrowRight, FiLayers } from "react-icons/fi";
import { FaGithub } from "react-icons/fa6";
import { SpotlightCard } from "@/components/motion/Reveal";

export interface ShowcaseProject {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  cover_image_url: string | null;
  technologies: string[] | null;
  github_link: string | null;
  demo_link: string | null;
}

interface PillarCard {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  cta: string;
}

const fallbackPillars: PillarCard[] = [
  {
    id: "arch",
    index: "01",
    category: "System Design",
    title: "Full-Stack Product Architecture",
    description:
      "End-to-end Next.js & PostgreSQL systems designed with clean boundaries, strict TypeScript contracts, and fast perceived performance.",
    tags: ["Next.js 16", "PostgreSQL", "Drizzle ORM"],
    href: "/projects",
    cta: "Explore Projects",
  },
  {
    id: "ai",
    index: "02",
    category: "Applied Intelligence",
    title: "Context-Aware AI & RAG Pipelines",
    description:
      "Embedding-driven semantic search, streaming tool-calling interfaces, and guardrailed assistants integrated smoothly into modern UX.",
    tags: ["Vercel AI SDK", "pgvector", "Streaming"],
    href: "/about",
    cta: "About My Stack",
  },
  {
    id: "motion",
    index: "03",
    category: "Motion & Craft",
    title: "Choreographed Interactive UI",
    description:
      "Physics-based spring transitions, scroll-linked timelines, and crisp layout motion that elevate clarity without sacrificing speed.",
    tags: ["Framer Motion", "Lenis", "Tailwind v4"],
    href: "/blogs",
    cta: "Read Notes",
  },
  {
    id: "collab",
    index: "04",
    category: "Delivery",
    title: "Production-Ready Engineering",
    description:
      "From authentication and push notifications to SEO metadata and resilient deployments — built to scale cleanly in production.",
    tags: ["NextAuth", "Web Push", "Edge Ready"],
    href: "/contact",
    cta: "Work Together",
  },
];

export default function HorizontalShowcase({
  projects,
}: {
  projects: ShowcaseProject[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const hasProjects = projects.length > 0;
  const itemsCount = hasProjects ? projects.length : fallbackPillars.length;
  const [activeIndex, setActiveIndex] = useState(1);
  const [maxShift, setMaxShift] = useState(() =>
    itemsCount <= 1 ? 0 : Math.min(900, (itemsCount - 1) * 240)
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      if (itemsCount <= 1) {
        setMaxShift(0);
        return;
      }
      const paddingLeft = parseFloat(getComputedStyle(viewport).paddingLeft) || 0;
      const availableWidth = Math.max(0, viewport.clientWidth - paddingLeft);
      const overflow = Math.max(0, track.scrollWidth - availableWidth);
      const minGlide = Math.round(track.scrollWidth * 0.22);
      setMaxShift(Math.max(overflow, minGlide));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [itemsCount]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 34,
    mass: 0.2,
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -maxShift]);

  // Subtle opposing horizontal background typography drift
  const watermarkX = useTransform(smoothProgress, [0, 1], ["-6%", "12%"]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const idx = Math.min(
      itemsCount,
      Math.max(1, Math.round(latest * Math.max(1, itemsCount - 1)) + 1)
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const scrollDistancePx = Math.max(320, maxShift);

  return (
    <section
      id="projects"
      aria-label="Projects showcase"
      className="relative w-full py-12 md:py-0"
    >
      {/* ── Desktop: Sticky Scroll-Driven Horizontal Track ── */}
      <div
        ref={containerRef}
        className="hidden md:block relative"
        style={{ height: `calc(100vh + ${scrollDistancePx}px)` }}
      >
        <div className="sticky top-0 h-screen pt-[var(--navbar-h)] overflow-hidden flex flex-col justify-center">
          {/* Opposing horizontal watermark */}
          <motion.div
            style={{ x: watermarkX }}
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-display text-[9rem] lg:text-[12rem] font-bold tracking-tighter text-foreground/[0.03] select-none will-change-transform"
            aria-hidden="true"
          >
            {hasProjects
              ? "PROJECTS • ENGINEERING • ARCHITECTURE • "
              : "ARCHITECTURE • INTELLIGENCE • SYSTEMS • "}
          </motion.div>

          {/* Header Bar */}
          <div className="w-full max-w-6xl mx-auto px-10 mb-8 flex items-end justify-between relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted mb-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>{hasProjects ? "01 / Selected Work" : "01 / Capabilities"}</span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                {hasProjects ? "Projects" : "Projects & Architecture"}
              </h2>
            </div>

            <div className="flex items-center gap-6">
              {/* Progress Bar */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-foreground font-medium tabular-nums">
                  {String(activeIndex).padStart(2, "0")}
                </span>
                <div className="w-28 h-[2px] bg-border-primary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-accent origin-left"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>
                <span className="font-mono text-xs text-text-muted tabular-nums">
                  {String(itemsCount).padStart(2, "0")}
                </span>
              </div>

              <Link
                href={hasProjects ? "/projects" : "https://github.com/Shreyash0712"}
                target={hasProjects ? undefined : "_blank"}
                rel={hasProjects ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-text-secondary hover:text-accent transition-colors"
              >
                <span>{hasProjects ? "View all projects" : "Browse GitHub"}</span>
                {hasProjects ? (
                  <FiArrowRight className="w-3.5 h-3.5" />
                ) : (
                  <FiArrowUpRight className="w-3.5 h-3.5" />
                )}
              </Link>
            </div>
          </div>

          {/* Horizontal Card Track */}
          <div
            ref={viewportRef}
            className="w-full pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))] relative z-10"
          >
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex items-stretch gap-6 w-max pr-24 will-change-transform"
            >
              {hasProjects
                ? projects.map((project, i) => (
                    <div
                      key={project.id}
                      className="w-[410px] lg:w-[460px] shrink-0"
                    >
                      <SpotlightCard className="h-full flex flex-col overflow-hidden glass-panel hover:border-foreground/25 hover:-translate-y-1 transition-all duration-300 group">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="relative aspect-[16/9] bg-hover-bg overflow-hidden block border-b border-border-primary"
                        >
                          {project.cover_image_url ? (
                            <Image
                              src={project.cover_image_url}
                              alt={project.title}
                              fill
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              sizes="460px"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-dot-matrix flex items-center justify-center">
                              <span className="font-display text-5xl font-bold text-foreground/15">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                            </div>
                          )}
                        </Link>

                        <div className="relative z-10 p-6 flex flex-col flex-1">
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div className="flex flex-wrap gap-1.5">
                              {project.technologies?.slice(0, 3).map((tech, idx) => (
                                <span
                                  key={idx}
                                  className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-hover-bg border border-border-primary text-text-secondary"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <span className="font-mono text-[11px] text-text-muted">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                          </div>

                          <Link href={`/projects/${project.slug}`}>
                            <h3 className="font-display text-xl font-semibold text-foreground tracking-tight group-hover:text-accent transition-colors">
                              {project.title}
                            </h3>
                          </Link>

                          {project.excerpt && (
                            <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 mt-2 leading-relaxed flex-1">
                              {project.excerpt}
                            </p>
                          )}

                          <div className="flex items-center justify-between pt-4 mt-5 border-t border-border-primary/70 text-xs">
                            <div className="flex items-center gap-4">
                              {project.github_link && (
                                <a
                                  href={project.github_link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-text-secondary hover:text-foreground transition-colors"
                                >
                                  <FaGithub className="w-3.5 h-3.5" />
                                  <span>Code</span>
                                </a>
                              )}
                              {project.demo_link && (
                                <a
                                  href={project.demo_link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-text-secondary hover:text-foreground transition-colors"
                                >
                                  <span>Live</span>
                                  <FiArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-accent hover:underline underline-offset-4"
                            >
                              View
                              <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </div>
                        </div>
                      </SpotlightCard>
                    </div>
                  ))
                : fallbackPillars.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="w-[410px] lg:w-[450px] shrink-0"
                    >
                      <SpotlightCard className="p-7 h-full min-h-[300px] flex flex-col justify-between glass-panel hover:border-foreground/25 hover:-translate-y-1 transition-all duration-300 group">
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-6">
                            <span className="font-mono text-xs text-accent font-medium">
                              {pillar.index} / {pillar.category}
                            </span>
                            <FiLayers className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
                          </div>
                          <h3 className="font-display text-2xl font-bold text-foreground tracking-tight mb-3">
                            {pillar.title}
                          </h3>
                          <p className="text-sm text-text-secondary leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>

                        <div className="relative z-10 pt-5 mt-6 border-t border-border-primary/70 flex items-center justify-between gap-4">
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-hover-bg border border-border-primary text-text-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={pillar.href}
                            className="inline-flex items-center gap-1 text-xs font-medium text-foreground group-hover:text-accent shrink-0 transition-colors"
                          >
                            <span>{pillar.cta}</span>
                            <FiArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </SpotlightCard>
                    </div>
                  ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Mobile / Tablet: Swipeable Snap-Scroll Horizontal Track ── */}
      <div className="md:hidden w-full">
        <div className="px-6 mb-5 flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span>{hasProjects ? "01 / Selected Work" : "01 / Capabilities"}</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              {hasProjects ? "Projects" : "Projects & Architecture"}
            </h2>
          </div>
          <Link
            href={hasProjects ? "/projects" : "https://github.com/Shreyash0712"}
            target={hasProjects ? undefined : "_blank"}
            rel={hasProjects ? undefined : "noopener noreferrer"}
            className="font-mono text-[10px] uppercase tracking-wider text-text-muted hover:text-accent"
          >
            {hasProjects ? "All →" : "GitHub →"}
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 pb-4">
          {hasProjects
            ? projects.map((project, i) => (
                <div
                  key={project.id}
                  className="w-[82vw] max-w-[340px] shrink-0 snap-center"
                >
                  <SpotlightCard className="h-full flex flex-col overflow-hidden glass-panel">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative aspect-[16/10] bg-hover-bg block border-b border-border-primary"
                    >
                      {project.cover_image_url ? (
                        <Image
                          src={project.cover_image_url}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="82vw"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-dot-matrix flex items-center justify-center">
                          <span className="font-display text-4xl font-bold text-foreground/20">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                      )}
                    </Link>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-display text-lg font-semibold text-foreground mb-1.5">
                        {project.title}
                      </h3>
                      {project.excerpt && (
                        <p className="text-xs text-text-secondary line-clamp-2 mb-4 flex-1">
                          {project.excerpt}
                        </p>
                      )}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-accent"
                      >
                        View Project
                        <FiArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </SpotlightCard>
                </div>
              ))
            : fallbackPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="w-[82vw] max-w-[340px] shrink-0 snap-center"
                >
                  <SpotlightCard className="p-6 h-full flex flex-col justify-between glass-panel">
                    <div>
                      <span className="font-mono text-[11px] text-accent block mb-3">
                        {pillar.index} / {pillar.category}
                      </span>
                      <h3 className="font-display text-xl font-bold text-foreground mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                    <div className="pt-4 mt-5 border-t border-border-primary/60 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-text-muted">
                        {pillar.tags.slice(0, 2).join(" · ")}
                      </span>
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent"
                      >
                        {pillar.cta}
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </SpotlightCard>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
