"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FiArrowUpRight } from "react-icons/fi";

const links = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Resume", href: "/resume" },
];

export default function Navbar() {
  const pathname = usePathname();
  const currentPath = pathname || "/";
  const isHome = currentPath === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  const isLinkActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6 md:px-10 pt-3 md:pt-4">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto mx-auto max-w-6xl flex items-center justify-between transition-all duration-500 ease-out rounded-full ${
            scrolled
              ? "px-4 sm:px-5 h-14 md:h-[60px] glass-panel shadow-[0_10px_40px_-15px_rgba(0,0,0,0.18)]"
              : "px-2 sm:px-4 h-16 md:h-[68px] bg-transparent border border-transparent"
          }`}
        >
          {/* Left: Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group py-1 shrink-0"
            aria-label="Shreyash Swami Home"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-xl overflow-hidden border border-border-primary/60 bg-card/70 backdrop-blur-sm p-1 group-hover:border-accent/60 transition-colors">
              <Image
                src="/Logo.svg"
                alt="Shreyash Swami Logo"
                fill
                className="object-contain p-1 dark:invert transition-transform duration-300 group-hover:scale-110"
                priority
                sizes="40px"
              />
            </div>
            <span className="hidden lg:inline-flex items-center gap-1.5 font-display text-sm font-semibold tracking-tight text-foreground">
              Shreyash
              <span className="text-accent">.</span>
            </span>
          </Link>

          {/* Center: Floating Pill Nav with Framer Motion layoutId */}
          <div className="hidden md:flex items-center gap-0.5 bg-card/75 backdrop-blur-xl px-1.5 py-1.5 rounded-full border border-border-primary shadow-xs">
            {links.map(({ label, href }) => {
              const active = isLinkActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.14em] transition-colors duration-200 ${
                    active
                      ? "text-primary-foreground font-medium"
                      : "text-text-muted hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-primary shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              href="https://github.com/sponsors/Shreyash0712"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider border border-border-primary bg-card/80 hover:border-accent/60 hover:bg-hover-bg text-text-secondary hover:text-foreground transition-all group"
              title="Sponsor on GitHub"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span>Sponsor</span>
              <FiArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile: Theme + Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              id="mobile-menu-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="w-9 h-9 rounded-full border border-border-primary bg-card/80 flex items-center justify-center text-foreground hover:bg-hover-bg transition-colors cursor-pointer"
            >
              <div className="w-4 h-3.5 flex flex-col justify-between">
                <span
                  className={`block h-[1.5px] w-4 bg-foreground rounded-full transition-all duration-300 origin-center ${
                    menuOpen ? "rotate-45 translate-y-[6px]" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 bg-foreground rounded-full transition-all duration-300 ${
                    menuOpen ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 bg-foreground rounded-full transition-all duration-300 origin-center ${
                    menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Studio Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl flex flex-col justify-between px-8 pt-28 pb-12 md:hidden"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted mb-3">
                Navigation
              </span>
              {links.map(({ label, href }, i) => {
                const active = isLinkActive(href);
                return (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      delay: i * 0.045,
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-3 border-b border-border-primary/60 font-display text-3xl font-semibold tracking-tight transition-colors ${
                        active ? "text-accent" : "text-foreground/85 hover:text-foreground"
                      }`}
                    >
                      <span>{label}</span>
                      <span className="font-mono text-xs text-text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="flex items-center justify-between pt-6"
            >
              <Link
                href="https://github.com/sponsors/Shreyash0712"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider bg-primary text-primary-foreground"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Sponsor on GitHub
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <span className="font-mono text-[11px] text-text-muted">
                &copy; {new Date().getFullYear()}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for non-home routes */}
      {!isHome && <div className="h-[calc(var(--navbar-h)+12px)]" />}
    </>
  );
}
