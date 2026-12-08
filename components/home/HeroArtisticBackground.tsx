"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function HeroArtisticBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafScroll = 0;
    const handleScroll = () => {
      if (prefersReducedMotion || !parallaxRef.current) return;
      if (rafScroll) return;
      rafScroll = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 1000);
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
        }
        rafScroll = 0;
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!containerRef.current || !spotlightRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= -100 && x <= rect.width + 100 && y >= -100 && y <= rect.height + 100) {
        spotlightRef.current.style.opacity = "1";
        spotlightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      } else {
        spotlightRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafScroll) cancelAnimationFrame(rafScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-x-0 top-0 w-full h-[125vh] min-h-[820px] overflow-hidden z-0 select-none"
      aria-hidden="true"
    >
      {/* Subtle Parallax Atmospheric Art Backdrop */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        {/* Dark Mode Backdrop */}
        <div className="hidden dark:block absolute inset-0">
          <div className="block sm:hidden absolute inset-0">
            <Image
              src="/nature-dark-mobile.jpg"
              alt=""
              fill
              priority
              className="object-cover object-center opacity-35 saturate-[0.85] contrast-[1.08]"
              sizes="100vw"
            />
          </div>
          <div className="hidden sm:block absolute inset-0">
            <Image
              src="/nature-dark.jpg"
              alt=""
              fill
              priority
              className="object-cover object-center opacity-30 saturate-[0.85] contrast-[1.08]"
              sizes="100vw"
            />
          </div>
        </div>

        {/* Light Mode Backdrop */}
        <div className="block dark:hidden absolute inset-0">
          <div className="block sm:hidden absolute inset-0">
            <Image
              src="/nature-light-mobile.jpg"
              alt=""
              fill
              priority
              className="object-cover object-center opacity-35 saturate-[0.9] contrast-[1.05]"
              sizes="100vw"
            />
          </div>
          <div className="hidden sm:block absolute inset-0">
            <Image
              src="/nature-light.jpg"
              alt=""
              fill
              priority
              className="object-cover object-center opacity-30 saturate-[0.9] contrast-[1.05]"
              sizes="100vw"
            />
          </div>
        </div>
      </div>

      {/* Crisp Architectural Grid Overlay with Radial Fade */}
      <div
        className="absolute inset-0 bg-arch-grid opacity-[0.45] dark:opacity-[0.35]"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 65% at 50% 35%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 50% 35%, black 30%, transparent 100%)",
        }}
      />

      {/* Ambient Atmospheric Glow Orbs */}
      <div className="absolute -top-24 left-[12%] w-[360px] sm:w-[520px] h-[360px] sm:h-[520px] rounded-full bg-[#ff5533]/12 dark:bg-[#ff6b4a]/16 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-[22%] right-[6%] w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] rounded-full bg-indigo-500/10 dark:bg-indigo-400/12 blur-[130px]" />

      {/* GPU Pointer Spotlight */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute -top-64 -left-64 w-[512px] h-[512px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)",
        }}
      />

      {/* Bottom Fade into Page Background */}
      <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 bg-gradient-to-t from-background via-background/85 to-transparent" />
    </div>
  );
}
