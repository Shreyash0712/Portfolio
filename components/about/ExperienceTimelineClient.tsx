"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SpotlightCard } from "@/components/motion/Reveal";

export interface TimelineItem {
  id: string;
  companyName: string;
  position: string;
  logoUrl: string | null;
  dateRange: string;
  isCurrent: boolean;
  descriptionNode: React.ReactNode;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ExperienceTimelineClient({
  items,
}: {
  items: TimelineItem[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="mt-20">
      <div className="flex items-center justify-between mb-10 pb-4 border-b border-border-primary">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted block mb-1.5">
            Career Path
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Work Experience
          </h2>
        </div>
        <span className="font-mono text-xs text-text-muted">
          {items.length} {items.length === 1 ? "Role" : "Roles"}
        </span>
      </div>

      <div ref={containerRef} className="relative ml-3 md:ml-4 space-y-8">
        {/* Static track */}
        <div
          className="absolute left-0 top-2 bottom-2 w-px bg-border-primary"
          aria-hidden="true"
        />
        {/* Scroll-drawn active accent spine */}
        <motion.div
          style={{ scaleY: lineScaleY, originY: 0 }}
          className="absolute left-0 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-accent via-amber-400 to-indigo-500 rounded-full"
          aria-hidden="true"
        />

        {items.map((exp, index) => (
          <motion.div
            key={exp.id || index}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: Math.min(index * 0.08, 0.25),
              ease: EASE_EXPO,
            }}
            className="relative pl-8 md:pl-10 group"
          >
            {/* Timeline Marker */}
            <div className="absolute -left-[17px] top-6 flex items-center justify-center w-8 h-8 rounded-full border border-border-primary bg-card shadow-sm ring-4 ring-background transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/60">
              {exp.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={exp.logoUrl}
                  alt={exp.companyName}
                  className="w-5 h-5 rounded-sm object-cover"
                />
              ) : (
                <div
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    exp.isCurrent
                      ? "bg-emerald-500 animate-pulse"
                      : "bg-text-muted group-hover:bg-accent"
                  }`}
                />
              )}
            </div>

            <SpotlightCard className="p-6 sm:p-7 glass-panel hover:border-accent/40">
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                      {exp.position}
                    </h3>
                    <div className="text-sm font-medium text-accent mt-0.5">
                      {exp.companyName}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1 rounded-full bg-hover-bg border border-border-primary font-mono text-[11px] text-text-secondary whitespace-nowrap">
                    {exp.isCurrent && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                    <span>{exp.dateRange}</span>
                  </div>
                </div>

                {exp.descriptionNode}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
