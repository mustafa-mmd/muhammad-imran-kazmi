"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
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

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#060913]/75 backdrop-blur-xl">
        {/* Scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0%" }}
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#7C5CFF] via-[#22D3EE] to-[#7C5CFF]"
        />

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#hero"
            aria-label={`${portfolioData.identity.name} — Back to top`}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1324] font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] text-[#E8ECF8] transition-colors group-hover:border-[#22D3EE]/50">
              MI<span className="text-[#22D3EE]">K</span>
            </span>
            <span className="hidden font-[family-name:var(--font-mono)] text-xs tracking-[0.16em] text-[#8B95B5] sm:inline">
              IMRAN KAZMI
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {portfolioData.navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-lg px-3 py-2 text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-[#E8ECF8]"
                      : "text-[#8B95B5] hover:text-[#E8ECF8]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full border border-white/10 bg-[#0D1324]/90 px-4 py-2 text-xs font-medium text-[#E8ECF8] transition-all hover:border-[#22D3EE]/40 hover:bg-[#141B33] sm:inline-flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to Collaborations
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1324] text-[#E8ECF8] transition-colors hover:border-[#7C5CFF]/60 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#060913]/95 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {portfolioData.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ delay: idx * 0.045, duration: 0.3 }}
                  className={`flex items-baseline justify-between border-b border-white/[0.06] py-3 font-[family-name:var(--font-display)] text-2xl font-semibold ${
                    activeId === item.id
                      ? "text-[#22D3EE]"
                      : "text-[#E8ECF8]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-[family-name:var(--font-mono)] text-xs text-[#8B95B5]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-sm text-[#8B95B5]">
              <p className="font-[family-name:var(--font-mono)] text-xs tracking-wider text-[#22D3EE] uppercase">
                {portfolioData.identity.location}
              </p>
              <a
                href={`mailto:${portfolioData.identity.email}`}
                className="text-[#E8ECF8] underline decoration-[#7C5CFF]/60 underline-offset-4"
              >
                {portfolioData.identity.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
