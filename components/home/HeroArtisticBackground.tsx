"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroArtisticBackground() {
  const { scrollY } = useScroll();
  const trackOneX = useTransform(scrollY, [0, 900], ["0%", "-14%"]);
  const trackTwoX = useTransform(scrollY, [0, 900], ["0%", "14%"]);
  const gridY = useTransform(scrollY, [0, 900], [0, 90]);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 w-full h-[115vh] min-h-[780px] overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Crisp Architectural Grid with Smooth Radial Mask */}
      <motion.div
        style={{
          y: gridY,
          maskImage:
            "radial-gradient(ellipse 85% 68% at 50% 38%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 68% at 50% 38%, black 35%, transparent 100%)",
        }}
        className="absolute inset-0 bg-arch-grid opacity-60 dark:opacity-45 will-change-transform"
      />

      {/* Subtle Fine Dot Matrix Accent */}
      <div
        className="absolute inset-0 bg-dot-matrix opacity-35 dark:opacity-25"
        style={{
          maskImage:
            "radial-gradient(ellipse 65% 55% at 72% 40%, black 15%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 55% at 72% 40%, black 15%, transparent 85%)",
        }}
      />

      {/* Clean Horizontal Parallax Guide Lines */}
      <div className="absolute inset-0 flex flex-col justify-between py-28 opacity-45 dark:opacity-35">
        <motion.div
          style={{ x: trackOneX }}
          className="flex items-center gap-12 whitespace-nowrap will-change-transform"
        >
          <div className="h-px w-[45vw] bg-gradient-to-r from-transparent via-border-primary to-accent/40" />
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-text-muted/60">
            01 // ARCHITECTURE
          </span>
          <div className="h-px w-[65vw] bg-gradient-to-r from-accent/30 via-border-primary to-transparent" />
        </motion.div>

        <motion.div
          style={{ x: trackTwoX }}
          className="flex items-center gap-12 whitespace-nowrap -ml-32 will-change-transform"
        >
          <div className="h-px w-[55vw] bg-gradient-to-r from-transparent via-border-primary to-transparent" />
          <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-text-muted/60">
            02 // SYSTEMS &amp; MOTION
          </span>
          <div className="h-px w-[55vw] bg-gradient-to-r from-transparent via-border-primary to-transparent" />
        </motion.div>
      </div>

      {/* Minimal Rotating Geometric Reticle (Top Right, Zero Glow) */}
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        viewBox="0 0 400 400"
        fill="none"
        className="hidden sm:block absolute -top-24 -right-24 w-[420px] h-[420px] text-border-primary opacity-75"
      >
        <circle
          cx="200"
          cy="200"
          r="160"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="200"
          cy="200"
          r="112"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <line
          x1="200"
          y1="20"
          x2="200"
          y2="380"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 8"
        />
        <line
          x1="20"
          y1="200"
          x2="380"
          y2="200"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 8"
        />
      </motion.svg>

      {/* Clean Bottom Fade into Page Background */}
      <div className="absolute inset-x-0 bottom-0 h-44 sm:h-56 bg-gradient-to-t from-background via-background/85 to-transparent" />
    </div>
  );
}
