"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub, FaStar, FaCodeBranch, FaUsers } from "react-icons/fa6";
import {
  FiGitCommit,
  FiArrowUpRight,
  FiArrowRight,
  FiCode,
  FiLayers,
  FiCpu,
  FiTerminal,
} from "react-icons/fi";
import {
  Reveal,
  SpotlightCard,
  Magnetic,
  CountUp,
} from "@/components/motion/Reveal";

const heroNavLinks = [
  { index: "01", label: "Projects", tag: "Selected builds", href: "/projects" },
  { index: "02", label: "Blogs", tag: "Engineering notes", href: "/blogs" },
  { index: "03", label: "About", tag: "Background & stack", href: "/about" },
  { index: "04", label: "Contact", tag: "Start a project", href: "/contact" },
  { index: "05", label: "Resume", tag: "CV & credentials", href: "/resume" },
];

export interface ContributionDay {
  contributionCount: number;
  date: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface GithubStatsData {
  followers: number;
  totalStars: number;
  totalRepos: number;
  totalPRs: number;
  commits: number;
  contributedTo: number;
  linesOfCode: number;
  calendar: ContributionWeek[];
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HeroClient({
  stats,
}: {
  stats: GithubStatsData | null;
}) {
  return (
    <div className="w-full relative z-10">
      {/* ── First Viewport: Architectural Editorial Hero ── */}
      <div className="min-h-[92svh] w-full max-w-6xl mx-auto px-6 md:px-10 flex flex-col justify-between pt-28 sm:pt-32 pb-10">
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_EXPO }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border-primary/60"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
              Available for new builds
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-text-muted">
            <span>Full-Stack &amp; AI Systems</span>
            <span className="hidden sm:inline text-border-primary">/</span>
            <span className="hidden sm:inline">Next.js · TypeScript · Node</span>
          </div>
        </motion.div>

        {/* Centerpiece Split: Oversized Typography + Interactive Studio Index */}
        <div className="my-auto py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left: Kinetic Display Headline & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.75, ease: EASE_EXPO }}
                className="font-display text-[3.4rem] sm:text-7xl md:text-8xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-[0.94] text-foreground"
              >
                Shreyash
              </motion.h1>
            </div>
            <div className="overflow-hidden mt-1 sm:mt-2">
              <motion.div
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.08, ease: EASE_EXPO }}
                className="flex items-baseline gap-4 flex-wrap"
              >
                <span className="font-serif-editorial italic font-normal text-[3.4rem] sm:text-7xl md:text-8xl lg:text-[5.5rem] tracking-[-0.02em] leading-[0.95] text-accent">
                  Swami
                </span>
                <span className="hidden sm:inline-block h-[2px] w-16 bg-accent/60 rounded-full mb-3" />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_EXPO }}
              className="mt-6 sm:mt-8 text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed"
            >
              Crafting crisp, high-craft web applications, resilient backend architectures, and intelligent AI interfaces that feel effortless to use.
            </motion.p>

            {/* Magnetic CTA Cluster */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-all shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] group"
                >
                  <span>Explore Work</span>
                  <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>

              <Magnetic>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium glass-panel hover:border-accent/60 text-foreground transition-all group"
                >
                  <span>Get in Touch</span>
                  <FiArrowUpRight className="w-4 h-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-mono uppercase tracking-wider text-text-muted hover:text-foreground transition-colors"
              >
                Resume
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Crisp Directory Index Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE_EXPO }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-5 sm:p-6 glass-panel shadow-[0_20px_60px_-25px_rgba(0,0,0,0.2)]">
              <div className="relative z-10">
                <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-border-primary">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
                    Directory / Index
                  </span>
                  <span className="font-mono text-[11px] text-accent">
                    05 Routes
                  </span>
                </div>

                <nav aria-label="Hero navigation" className="flex flex-col">
                  {heroNavLinks.map(({ index, label, tag, href }, i) => (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.3 + i * 0.055,
                        duration: 0.45,
                        ease: EASE_EXPO,
                      }}
                    >
                      <Link
                        href={href}
                        className="group flex items-center justify-between py-3 px-2.5 -mx-2.5 rounded-xl hover:bg-hover-bg transition-all duration-200"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="font-mono text-[11px] text-text-muted group-hover:text-accent transition-colors">
                            {index}
                          </span>
                          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-foreground group-hover:translate-x-1 transition-transform duration-200">
                            {label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span className="hidden sm:inline text-xs text-text-muted group-hover:text-text-secondary transition-colors">
                            {tag}
                          </span>
                          <FiArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex items-center justify-between pt-4 text-[11px] font-mono uppercase tracking-[0.18em] text-text-muted"
        >
          <a
            href="#telemetry"
            className="inline-flex items-center gap-2.5 hover:text-foreground transition-colors group"
          >
            <span className="w-5 h-8 rounded-full border border-border-primary flex items-start justify-center p-1">
              <motion.span
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-1.5 rounded-full bg-accent"
              />
            </span>
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline">Crafted for speed &amp; clarity</span>
        </motion.div>
      </div>

      {/* ── Below The Fold: Telemetry & Capabilities Bento ── */}
      <div
        id="telemetry"
        className="w-full max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-16"
      >
        {stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 28-Day Commit Activity Sparkline */}
            <Reveal className="col-span-1 md:col-span-2 lg:col-span-2">
              <SpotlightCard className="p-6 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                    <span className="flex items-center gap-2">
                      <FiGitCommit className="w-4 h-4 text-emerald-500" />
                      Commit Telemetry
                    </span>
                    <span>Last 28 Days</span>
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                    <CountUp value={stats.commits} />{" "}
                    <span className="text-base font-normal text-text-muted">
                      contributions
                    </span>
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-4 border-t border-border-primary/60">
                  <div className="flex items-end gap-1.5 h-24">
                    {stats.calendar
                      .flatMap((week) => week.contributionDays)
                      .slice(-28)
                      .map((day, i) => {
                        const count = day.contributionCount;
                        const heightPercent =
                          count === 0
                            ? 10
                            : Math.max(22, Math.min(100, (count / 6) * 100));
                        const formattedDate = new Date(
                          day.date
                        ).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        });

                        return (
                          <div
                            key={i}
                            className="relative flex-1 group/bar h-full flex items-end"
                          >
                            <motion.div
                              initial={{ scaleY: 0 }}
                              whileInView={{ scaleY: 1 }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.5,
                                delay: i * 0.018,
                                ease: EASE_EXPO,
                              }}
                              style={{
                                height: `${heightPercent}%`,
                                originY: 1,
                              }}
                              className={`w-full rounded-sm transition-colors duration-200 cursor-pointer ${
                                count === 0
                                  ? "bg-hover-bg group-hover/bar:bg-text-muted/40"
                                  : "bg-emerald-500/80 group-hover/bar:bg-accent"
                              }`}
                            />
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-card text-foreground border border-border-primary text-[11px] whitespace-nowrap rounded-lg opacity-0 group-hover/bar:opacity-100 transition-all pointer-events-none z-50 shadow-lg">
                              <span className="font-medium">
                                {count} commits
                              </span>
                              <span className="text-text-muted block text-[10px]">
                                {formattedDate}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Total Stars */}
            <Reveal delay={0.08}>
              <SpotlightCard className="p-6 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-text-muted mb-6">
                  <span className="flex items-center gap-2">
                    <FaStar className="w-3.5 h-3.5 text-amber-500" />
                    GitHub Stars
                  </span>
                </div>
                <div className="relative z-10">
                  <div className="font-display text-4xl font-bold text-foreground tracking-tight">
                    <CountUp value={stats.totalStars} />
                  </div>
                  <p className="text-xs text-text-muted mt-1.5">
                    Earned across public repositories
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Repositories */}
            <Reveal delay={0.14}>
              <SpotlightCard className="p-6 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-text-muted mb-6">
                  <span className="flex items-center gap-2">
                    <FaGithub className="w-3.5 h-3.5 text-foreground" />
                    Repositories
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-hover-bg text-text-secondary border border-border-primary">
                    +{stats.contributedTo} contrib
                  </span>
                </div>
                <div className="relative z-10">
                  <div className="font-display text-4xl font-bold text-foreground tracking-tight">
                    <CountUp value={stats.totalRepos} />
                  </div>
                  <p className="text-xs text-text-muted mt-1.5">
                    Open source &amp; experimental builds
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Pull Requests */}
            <Reveal delay={0.18}>
              <SpotlightCard className="p-6 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-text-muted mb-6">
                  <span className="flex items-center gap-2">
                    <FaCodeBranch className="w-3.5 h-3.5 text-indigo-500" />
                    Pull Requests
                  </span>
                </div>
                <div className="relative z-10">
                  <div className="font-display text-4xl font-bold text-foreground tracking-tight">
                    <CountUp value={stats.totalPRs} />
                  </div>
                  <p className="text-xs text-text-muted mt-1.5">
                    Merged &amp; reviewed changes
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Community */}
            <Reveal delay={0.22} className="col-span-1 md:col-span-2 lg:col-span-3">
              <SpotlightCard className="p-6 h-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel">
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-hover-bg border border-border-primary flex items-center justify-center text-foreground">
                    <FaUsers className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      Open Source Community
                    </h3>
                    <p className="text-xs text-text-muted mt-0.5">
                      Building in public and collaborating with engineers worldwide on GitHub
                    </p>
                  </div>
                </div>
                <div className="relative z-10 flex items-center gap-5">
                  <div className="text-left sm:text-right">
                    <span className="font-display text-2xl font-bold text-foreground block">
                      <CountUp value={stats.followers} />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      Followers
                    </span>
                  </div>
                  <Magnetic>
                    <Link
                      href="https://github.com/Shreyash0712"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                    >
                      Follow
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </Magnetic>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        ) : (
          /* Crisp Studio Capabilities Bento (Graceful fallback when GitHub token is not configured) */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <Reveal className="md:col-span-5">
              <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-hover-bg border border-border-primary flex items-center justify-center text-accent">
                      <FiLayers className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px] text-text-muted">
                      01 / FRONTEND
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground tracking-tight mb-2">
                    Modern Web Architecture
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    Reactive, accessible interfaces powered by Next.js App Router, React 19 Server Components, and choreographed Framer Motion transitions.
                  </p>
                </div>
                <div className="relative z-10 mt-6 pt-4 border-t border-border-primary/60 flex items-center gap-2 font-mono text-[11px] text-text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Next.js 16 · React 19 · Tailwind v4
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.08} className="md:col-span-4">
              <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-hover-bg border border-border-primary flex items-center justify-center text-indigo-500">
                      <FiCpu className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px] text-text-muted">
                      02 / INTELLIGENCE
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground tracking-tight mb-2">
                    Applied AI Tooling
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    Streaming LLM pipelines, pgvector RAG retrieval, and production agentic workflows built into clean product surfaces.
                  </p>
                </div>
                <div className="relative z-10 mt-6 pt-4 border-t border-border-primary/60 flex items-center gap-2 font-mono text-[11px] text-text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  Vercel AI SDK · Neon Vector
                </div>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.14} className="md:col-span-3">
              <SpotlightCard className="p-6 sm:p-7 h-full flex flex-col justify-between glass-panel">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-hover-bg border border-border-primary flex items-center justify-center text-amber-500">
                      <FiTerminal className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px] text-text-muted">
                      03 / CORE
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground tracking-tight mb-2">
                    Type-Safe Systems
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    Clean relational schemas, Drizzle ORM, and resilient API boundaries.
                  </p>
                </div>
                <div className="relative z-10 mt-6 pt-4 border-t border-border-primary/60 flex items-center justify-between font-mono text-[11px] text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <FiCode className="w-3.5 h-3.5 text-accent" />
                    TS · Drizzle
                  </span>
                  <Link
                    href="https://github.com/Shreyash0712"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    GitHub
                    <FiArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        )}
      </div>
    </div>
  );
}
