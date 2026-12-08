"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped((prev) => !prev);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted mb-6">
        <span className="w-2 h-2 rounded-full bg-accent" />
        <span>Error / 404</span>
      </div>

      <div
        className="relative flex items-center justify-center w-full max-w-2xl mb-10"
        style={{ perspective: "1000px" }}
      >
        <div className="relative h-[1.3em] w-full text-center text-4xl sm:text-5xl md:text-6xl">
          <span
            className="block font-serif-editorial italic text-text-muted tracking-tight text-center leading-tight transition-all duration-700 ease-in-out origin-bottom"
            style={{
              transform: flipped ? "rotateX(-90deg)" : "rotateX(0deg)",
              opacity: flipped ? 0 : 1,
              backfaceVisibility: "hidden",
            }}
          >
            You shall not pass.
          </span>
          <span
            className="absolute top-0 left-0 right-0 font-display font-bold text-foreground tracking-tight text-center leading-tight transition-all duration-700 ease-in-out origin-top"
            style={{
              transform: flipped ? "rotateX(0deg)" : "rotateX(90deg)",
              opacity: flipped ? 1 : 0,
              backfaceVisibility: "hidden",
            }}
          >
            404 — Page not found.
          </span>
        </div>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono uppercase tracking-wider bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
      >
        <FiArrowLeft className="w-3.5 h-3.5" />
        Return Home
      </Link>
    </main>
  );
}
