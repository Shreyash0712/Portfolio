"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight, FiSearch, FiArrowRight, FiX } from "react-icons/fi";
import { SpotlightCard } from "@/components/motion/Reveal";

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

interface ProjectListProps {
  initialProjects: Project[];
  hideSearch?: boolean;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ProjectList({
  initialProjects,
  hideSearch = false,
}: ProjectListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string>("All");

  const availableTechs = useMemo(() => {
    const counts = new Map<string, number>();
    initialProjects.forEach((p) => {
      p.technologies?.forEach((t) => {
        const clean = t.trim();
        if (clean) counts.set(clean, (counts.get(clean) || 0) + 1);
      });
    });
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name]) => name);
    return ["All", ...sorted];
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return initialProjects.filter((project) => {
      const matchesTech =
        selectedTech === "All" ||
        project.technologies?.some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        );

      if (!matchesTech) return false;
      if (!query) return true;

      const titleMatch = project.title.toLowerCase().includes(query);
      const excerptMatch =
        project.excerpt?.toLowerCase().includes(query) || false;
      const techMatch =
        project.technologies?.some((tech) =>
          tech.toLowerCase().includes(query)
        ) || false;

      return titleMatch || excerptMatch || techMatch;
    });
  }, [initialProjects, searchQuery, selectedTech]);

  return (
    <>
      {!hideSearch && (
        <div className="mb-10 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative group w-full max-w-md">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text-muted group-focus-within:text-accent transition-colors">
                <FiSearch className="w-4 h-4" />
              </div>
              <input
                type="text"
                className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm text-foreground bg-card border border-border-primary rounded-full focus:border-accent/60 focus:outline-hidden transition-all placeholder:text-text-muted shadow-xs"
                placeholder="Search projects by title, stack, or summary..."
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
              Showing {filteredProjects.length} of {initialProjects.length}
            </span>
          </div>

          {/* Horizontal Scrollable Tech Filter Pills */}
          {availableTechs.length > 2 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {availableTechs.map((tech) => {
                const active = selectedTech === tech;
                return (
                  <button
                    key={tech}
                    onClick={() => setSelectedTech(tech)}
                    className={`relative px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? "text-primary-foreground"
                        : "text-text-secondary bg-card border border-border-primary hover:border-accent/50"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-tech-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-primary"
                      />
                    )}
                    <span className="relative z-10">{tech}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 px-6 rounded-2xl border border-border-primary bg-card/60">
          <p className="text-text-muted text-sm">
            No projects found matching your filter.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedTech("All");
            }}
            className="mt-4 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider bg-hover-bg text-foreground hover:bg-border-primary transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: EASE_EXPO,
                }}
              >
                <SpotlightCard className="group h-full flex flex-col overflow-hidden glass-panel hover:border-accent/45 hover:-translate-y-1 transition-all duration-300">
                  {/* Cover Image */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block relative aspect-[16/10] bg-hover-bg overflow-hidden border-b border-border-primary/70"
                  >
                    {project.cover_image_url ? (
                      <Image
                        src={project.cover_image_url}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-dot-matrix flex items-center justify-center">
                        <span className="font-display text-5xl font-bold text-foreground/15">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full glass-panel font-mono text-[10px] text-foreground opacity-90">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="relative z-10 flex flex-col flex-1 p-5 sm:p-6">
                    <div className="flex flex-wrap gap-1.5 mb-3 min-h-[24px]">
                      {project.technologies && project.technologies.length > 0 ? (
                        project.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="font-mono text-[10px] text-text-secondary bg-hover-bg px-2.5 py-0.5 rounded-full border border-border-primary/70"
                          >
                            {tech}
                          </span>
                        ))
                      ) : (
                        <span className="font-mono text-[10px] text-text-muted bg-hover-bg px-2.5 py-0.5 rounded-full">
                          Project
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="block group-hover:text-accent transition-colors"
                    >
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight leading-snug">
                        {project.title}
                      </h3>
                    </Link>

                    {project.excerpt && (
                      <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 mt-2 mb-4 leading-relaxed flex-1">
                        {project.excerpt}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-border-primary/60 text-xs">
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
                            <FiArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                          </a>
                        )}
                      </div>

                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-text-muted group-hover:text-accent transition-colors"
                      >
                        <span>Details</span>
                        <FiArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </>
  );
}
