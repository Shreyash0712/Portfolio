"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState, useRef, useCallback } from "react";

type Phase =
  | "hidden"
  | "fading"
  | "prepare"
  | "closing"
  | "closed"
  | "opening"
  | "fade-out";

const CLOSE_DURATION = 900;
const OPEN_DURATION = 900;
const FADE_DURATION = 220;
const ESCALATION_DELAY = 120;

export default function CloudTransition() {
  const pathname = usePathname();
  const router = useRouter();

  const [phase, setPhase] = useState<Phase>("closed");
  const currentPathRef = useRef(pathname);
  const isNavigatingRef = useRef(false);
  const usedCloudsRef = useRef(false);

  const [closingDone, setClosingDone] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const escalationRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (escalationRef.current) {
      clearTimeout(escalationRef.current);
      escalationRef.current = null;
    }
  }, []);

  const later = useCallback((fn: () => void, ms: number) => {
    timersRef.current.push(setTimeout(fn, ms));
  }, []);

  // Initial Load: closed -> opening -> hidden
  useEffect(() => {
    later(() => setPhase("opening"), 60);
    later(() => setPhase("hidden"), 60 + OPEN_DURATION);
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // prepare -> closing on next paint
  useEffect(() => {
    if (phase !== "prepare") return;
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        setPhase("closing");
        later(() => {
          setPhase("closed");
          setClosingDone(true);
        }, CLOSE_DURATION + 30);
      });
      timersRef.current.push(raf2 as unknown as ReturnType<typeof setTimeout>);
    });
    timersRef.current.push(raf1 as unknown as ReturnType<typeof setTimeout>);
  }, [phase, later]);

  // Intercept link clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor || !anchor.href || anchor.target === "_blank") return;

      let url: URL;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === currentPathRef.current) return;
      if (isNavigatingRef.current) return;

      e.preventDefault();
      isNavigatingRef.current = true;
      usedCloudsRef.current = false;
      setClosingDone(false);
      setPageLoaded(false);

      clearTimers();

      setPhase("fading");
      router.push(url.pathname + url.search + url.hash);

      escalationRef.current = setTimeout(() => {
        usedCloudsRef.current = true;
        setPhase("prepare");
      }, ESCALATION_DELAY);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [router, clearTimers]);

  // Pathname changed = page loaded
  useEffect(() => {
    if (pathname === currentPathRef.current) return;
    currentPathRef.current = pathname;

    if (escalationRef.current) {
      clearTimeout(escalationRef.current);
      escalationRef.current = null;
    }

    if (!usedCloudsRef.current) {
      later(() => {
        setPhase("fade-out");
        later(() => {
          setPhase("hidden");
          isNavigatingRef.current = false;
        }, FADE_DURATION);
      }, 40);
    } else {
      setPageLoaded(true);
    }
  }, [pathname, later]);

  // Slow-path gate
  useEffect(() => {
    if (!closingDone || !pageLoaded) return;

    later(() => {
      setPhase("opening");
      later(() => {
        setPhase("hidden");
        isNavigatingRef.current = false;
        usedCloudsRef.current = false;
        setClosingDone(false);
        setPageLoaded(false);
      }, OPEN_DURATION);
    }, 40);
  }, [closingDone, pageLoaded, later]);

  if (phase === "hidden") return null;

  const showShutters =
    phase === "prepare" ||
    phase === "closing" ||
    phase === "closed" ||
    phase === "opening";
  const isClosed = phase === "closing" || phase === "closed";
  const shouldAnimate = phase !== "prepare";

  const topOffset = showShutters && isClosed ? "0" : "-105vh";
  const bottomOffset = showShutters && isClosed ? "0" : "105vh";
  const backdropOpaque =
    phase === "fading" ||
    phase === "prepare" ||
    phase === "closing" ||
    phase === "closed";

  return (
    <div className="fixed inset-0 z-[9998] pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0 bg-background"
        style={{
          opacity: backdropOpaque ? 1 : 0,
          transition: `opacity ${FADE_DURATION}ms ease`,
        }}
      />

      {showShutters && (
        <>
          <div
            className="absolute top-0 left-0 w-full h-[50vh] bg-footer-bg border-b border-border-primary flex items-end justify-center pb-4"
            style={{
              transform: `translateY(${topOffset})`,
              transition: shouldAnimate
                ? `transform ${isClosed ? CLOSE_DURATION : OPEN_DURATION}ms ${
                    isClosed
                      ? "cubic-bezier(0.7, 0, 0.84, 0)"
                      : "cubic-bezier(0.16, 1, 0.3, 1)"
                  }`
                : "none",
            }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-text-muted/60">
              Shreyash Swami
            </span>
          </div>

          <div
            className="absolute bottom-0 left-0 w-full h-[50vh] bg-footer-bg border-t border-border-primary flex items-start justify-center pt-4"
            style={{
              transform: `translateY(${bottomOffset})`,
              transition: shouldAnimate
                ? `transform ${isClosed ? CLOSE_DURATION : OPEN_DURATION}ms ${
                    isClosed
                      ? "cubic-bezier(0.7, 0, 0.84, 0)"
                      : "cubic-bezier(0.16, 1, 0.3, 1)"
                  }`
                : "none",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          </div>
        </>
      )}
    </div>
  );
}
