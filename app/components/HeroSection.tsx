"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { MagneticButton } from "./MagneticButton";

const AgentNetworkCanvas = dynamic(
  () => import("./AgentNetworkCanvas").then((mod) => mod.AgentNetworkCanvas),
  { ssr: false }
);

const orbitAnchors = [
  "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
  "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
  "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
  "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
];

export function HeroSection() {
  const { identity } = portfolioData;
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 40 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % identity.rotatingRoles.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [identity.rotatingRoles.length, prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Dynamic Agent Network Canvas */}
      <AgentNetworkCanvas />

      {/* Desktop cursor-reactive radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 lg:block"
        style={{
          background: `radial-gradient(640px circle at ${glowPos.x}% ${glowPos.y}%, var(--spotlight-1), var(--spotlight-2) 38%, transparent 72%)`,
        }}
      />

      {/* Ambient glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-[360px] w-[360px] rounded-full blur-[120px] sm:h-[440px] sm:w-[440px]"
        style={{ background: "var(--mesh-1)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[340px] w-[340px] rounded-full blur-[120px] sm:h-[400px] sm:w-[400px]"
        style={{ background: "var(--mesh-2)" }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
        {/* Left column: Copy */}
        <div className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)] shadow-sm backdrop-blur-md sm:text-xs"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--secondary-text)]" />
            <span>{identity.location}</span>
            <span className="text-[var(--border-strong)]">•</span>
            <span className="font-medium text-[var(--secondary-text)]">
              IQRA University
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,6vw,5.1rem)] leading-[0.98] font-bold tracking-tight"
          >
            <span className="block text-[var(--text-main)]">Muhammad</span>
            <span className="brand-gradient-text block pb-1">Imran Kazmi</span>
          </motion.h1>

          {/* Rotating role text */}
          <div className="mt-4 flex min-h-[2.25rem] items-center gap-3 sm:mt-5">
            <span className="brand-gradient-bg h-[2px] w-7 shrink-0 rounded-full sm:w-9" />
            <div className="relative h-8 flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={identity.rotatingRoles[roleIndex]}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }
                  }
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="truncate font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-main)] sm:text-xl"
                >
                  {identity.rotatingRoles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
          >
            {identity.headline}. Bridging generative AI scholarship, healthcare
            informatics research, and production-ready autonomous agent
            orchestration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <MagneticButton
              href="#contact"
              className="brand-gradient-bg inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold text-[var(--cta-text)] shadow-[var(--cta-shadow)] transition-all hover:brightness-110 sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </MagneticButton>

            <MagneticButton
              href="/api/cv"
              download="Muhammad-Imran-Kazmi-CV.docx"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--primary-border)] bg-[var(--surface-solid)] px-6 py-3.5 text-sm font-semibold text-[var(--text-main)] shadow-sm backdrop-blur-md transition-all hover:border-[var(--secondary-border)] hover:bg-[var(--elevated)] sm:w-auto"
            >
              <Download className="h-4 w-4 text-[var(--primary-text)]" />
              <span>Download CV</span>
            </MagneticButton>

            <MagneticButton
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-main)] shadow-sm backdrop-blur-md transition-all hover:border-[var(--secondary-border)] hover:bg-[var(--elevated)] sm:w-auto"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--secondary-text)]" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right column: Portrait in glowing gradient ring + orbiting circular chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto block h-[250px] w-[250px] shrink-0 sm:h-[360px] sm:w-[360px] lg:mx-0 lg:h-[420px] lg:w-[420px] lg:justify-self-end"
        >
          {/* Outer glow halo */}
          <div
            aria-hidden="true"
            className="absolute inset-5 rounded-full blur-2xl"
            style={{
              background:
                "linear-gradient(135deg, var(--primary-soft), var(--secondary-soft), transparent)",
            }}
          />

          {/* Orbit track ring */}
          <div
            aria-hidden="true"
            className="absolute inset-[14px] rounded-full border border-dashed border-[var(--secondary-border)] sm:inset-[18px]"
          />

          {/* Portrait with 135deg gradient ring (centered inside orbit) */}
          <div className="brand-gradient-bg absolute inset-[30px] rounded-full p-[3px] shadow-[var(--card-shadow-hover)] sm:inset-[40px] lg:inset-[46px]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--surface-solid)]">
              <Image
                src={identity.photo.src}
                alt={identity.photo.alt}
                fill
                priority
                sizes="(max-width: 640px) 190px, (max-width: 1024px) 280px, 328px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20"
              />
            </div>
          </div>

          {/* Revolving circular orbit of compact round tech badges */}
          <motion.div
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{
              duration: 28,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute inset-[14px] z-20 sm:inset-[18px]"
          >
            {identity.heroChips.map((chip, index) => (
              <div
                key={chip}
                className={`absolute ${orbitAnchors[index % orbitAnchors.length]}`}
              >
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: -360 }}
                  transition={{
                    duration: 28,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ boxShadow: "var(--orbit-shadow)" }}
                  className="glass-card glass-border-gradient pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-[family-name:var(--font-mono)] text-[9.5px] font-semibold whitespace-nowrap text-[var(--text-main)] sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--secondary)]" />
                  <span>{chip}</span>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] text-[var(--text-muted)] uppercase transition-colors hover:text-[var(--secondary-text)] md:inline-flex"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[var(--secondary-text)]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
