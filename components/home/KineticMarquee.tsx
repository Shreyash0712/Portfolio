"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";

const rowOneItems = [
  "Next.js App Router",
  "React 19",
  "TypeScript",
  "PostgreSQL + pgvector",
  "Drizzle ORM",
  "Framer Motion",
  "Tailwind CSS v4",
  "Vercel AI SDK",
];

const rowTwoItems = [
  "System Architecture",
  "REST & Edge APIs",
  "RAG Pipelines",
  "Interactive Design",
  "Authentication & Security",
  "Web Push & PWAs",
  "Performance Tuning",
  "Full-Stack Delivery",
];

function MarqueeTrack({
  items,
  baseVelocity = -2.2,
  accent = false,
}: {
  items: string[];
  baseVelocity?: number;
  accent?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.5], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);
  const isHoveredRef = useRef(false);

  useAnimationFrame((_, delta) => {
    if (isHoveredRef.current) return;

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();

    if (vf < 0) {
      directionFactor.current = -1;
    } else if (vf > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 2.5);

    const next = baseX.get() + moveBy;
    // Wrap smoothly between -50% and 0% because the track renders two identical halves
    if (next <= -50) {
      baseX.set(0);
    } else if (next >= 0) {
      baseX.set(-50);
    } else {
      baseX.set(next);
    }
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      className="overflow-hidden select-none py-2.5"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-4 will-change-transform"
      >
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border transition-colors whitespace-nowrap ${
              accent
                ? "border-border-primary bg-card/80 text-foreground"
                : "border-border-primary/70 bg-hover-bg/60 text-text-secondary"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                idx % 3 === 0
                  ? "bg-accent"
                  : idx % 3 === 1
                  ? "bg-emerald-500"
                  : "bg-indigo-500"
              }`}
            />
            <span className="font-mono text-xs sm:text-[13px] tracking-wide">
              {item}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function KineticMarquee() {
  return (
    <section
      aria-label="Technical stack and engineering domains"
      className="relative w-full py-10 border-y border-border-primary bg-footer-bg/45 overflow-hidden"
    >
      {/* Left/Right edge masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="flex flex-col gap-1">
        <MarqueeTrack items={rowOneItems} baseVelocity={-2.2} accent />
        <MarqueeTrack items={rowTwoItems} baseVelocity={1.9} />
      </div>
    </section>
  );
}
