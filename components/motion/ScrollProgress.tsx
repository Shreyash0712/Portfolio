"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[70] pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#ff5533] via-[#ff8f73] to-amber-400 shadow-[0_0_10px_rgba(255,85,51,0.55)]"
        style={{ scaleX }}
      />
    </div>
  );
}
