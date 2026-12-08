"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, mounted, toggleTheme } = useTheme();

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    const sectionIds = ["hero", ...portfolioData.navItems.map((n) => n.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isDark = mounted ? theme === "dark" : false;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`pointer-events-auto relative mx-auto flex h-14 max-w-7xl items-center justify-between overflow-hidden rounded-2xl border px-3.5 transition-all duration-300 sm:h-16 sm:px-5 ${
            scrolled
              ? "border-[var(--border-strong)] bg-[var(--nav-bg)] shadow-[var(--card-shadow)] backdrop-blur-2xl"
              : "border-[var(--border-subtle)] bg-[var(--nav-bg)] shadow-sm backdrop-blur-xl"
          }`}
        >
          {/* Top scroll progress indicator */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX, transformOrigin: "0%" }}
            className="brand-gradient-bg absolute inset-x-0 top-0 h-[2.5px]"
          />

          {/* Brand */}
          <a
            href="#hero"
            aria-label={`${portfolioData.identity.name} — Back to top`}
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <span className="glass-border-gradient flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--surface-solid)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.14em] text-[var(--text-main)] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10 sm:text-sm">
              MI<span className="text-[var(--secondary-text)]">K</span>
            </span>
            <div className="hidden flex-col sm:flex">
              <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.12em] text-[var(--text-main)] uppercase">
                Imran Kazmi
              </span>
              <span className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-muted)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                Agentic AI Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--elevated)]/65 p-1 lg:flex"
          >
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-lg px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors xl:px-3 ${
                    isActive
                      ? "text-[var(--text-main)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-lg border border-[var(--primary-border)] bg-[var(--surface-solid)] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Download CV + Theme Toggle + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href="/api/cv"
              download="Muhammad-Imran-Kazmi-CV.docx"
              className="brand-gradient-bg hidden items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--cta-text)] shadow-[var(--cta-shadow)] transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download CV</span>
            </a>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="group relative inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-solid)] px-2.5 text-xs font-semibold text-[var(--text-main)] shadow-sm transition-all hover:border-[var(--primary-border)] hover:bg-[var(--elevated)] sm:h-10 sm:px-3"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-1.5"
                  >
                    <Sun className="h-4 w-4 text-[var(--accent-text)]" />
                    <span className="hidden xl:inline">Light</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-center gap-1.5"
                  >
                    <Moon className="h-4 w-4 text-[var(--primary-text)]" />
                    <span className="hidden xl:inline">Dark</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-solid)] text-[var(--text-main)] shadow-sm transition-colors hover:border-[var(--primary-border)] lg:hidden sm:h-10 sm:w-10"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Slide-Over / Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--drawer-bg)] px-5 pt-24 pb-8 backdrop-blur-2xl sm:px-8 lg:hidden"
          >
            <div>
              {/* Quick Actions inside Mobile Drawer */}
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <a
                  href="/api/cv"
                  download="Muhammad-Imran-Kazmi-CV.docx"
                  onClick={() => setMobileOpen(false)}
                  className="brand-gradient-bg inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[var(--cta-text)] shadow-[var(--cta-shadow)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-solid)] px-4 py-3 text-sm font-semibold text-[var(--text-main)] shadow-sm"
                >
                  {isDark ? (
                    <>
                      <Sun className="h-4 w-4 text-[var(--accent-text)]" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4 text-[var(--primary-text)]" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {portfolioData.navItems.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ delay: idx * 0.035, duration: 0.25 }}
                      className={`flex items-center justify-between rounded-xl border-b border-[var(--border-subtle)] px-2 py-3 font-[family-name:var(--font-display)] text-xl font-semibold transition-colors sm:text-2xl ${
                        isActive
                          ? "bg-[var(--primary-soft)] text-[var(--primary-text)]"
                          : "text-[var(--text-main)] hover:text-[var(--primary-text)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[var(--text-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-[var(--border-subtle)] pt-5 text-sm text-[var(--text-muted)]">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-[var(--secondary-text)] uppercase">
                {portfolioData.identity.location}
              </p>
              <a
                href={`mailto:${portfolioData.identity.email}`}
                className="truncate font-medium text-[var(--text-main)] underline decoration-[var(--primary-border)] underline-offset-4"
              >
                {portfolioData.identity.email}
              </a>
              <a
                href={portfolioData.identity.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-text)]"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
