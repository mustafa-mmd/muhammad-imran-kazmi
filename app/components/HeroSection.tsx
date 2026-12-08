"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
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
          background: `radial-gradient(620px circle at ${glowPos.x}% ${glowPos.y}%, rgba(124, 92, 255, 0.14), rgba(34, 211, 238, 0.05) 38%, transparent 70%)`,
        }}
      />

      {/* Ambient glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#7C5CFF]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#22D3EE]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
        {/* Left column: Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D1324]/80 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#8B95B5] backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>{identity.location}</span>
            <span className="text-white/20">•</span>
            <span className="text-[#22D3EE]">IQRA University</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-[family-name:var(--font-display)] text-[clamp(2.65rem,5.8vw,5.15rem)] leading-[0.98] font-bold tracking-tight"
          >
            <span className="block text-[#E8ECF8]">Muhammad</span>
            <span className="brand-gradient-text block pb-1">Imran Kazmi</span>
          </motion.h1>

          {/* Rotating role text */}
          <div className="mt-5 flex min-h-[2.25rem] items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE]" />
            <div className="relative h-8 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={identity.rotatingRoles[roleIndex]}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#E8ECF8] sm:text-xl"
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
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#8B95B5] sm:text-base"
          >
            {identity.headline}. Bridging generative AI scholarship, healthcare
            informatics research, and production-ready autonomous agent
            orchestration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE] px-6 py-3.5 text-sm font-semibold text-[#060913] shadow-[0_12px_36px_rgba(124,92,255,0.3)] transition-transform hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              <span>Get in Touch</span>
            </MagneticButton>

            <MagneticButton
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0D1324]/80 px-6 py-3.5 text-sm font-semibold text-[#E8ECF8] backdrop-blur-md transition-colors hover:border-[#22D3EE]/50 hover:bg-[#141B33]"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="h-4 w-4 text-[#22D3EE]" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right column: Portrait in glowing gradient ring + orbiting circular chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto block h-[300px] w-[300px] shrink-0 sm:h-[370px] sm:w-[370px] lg:mx-0 lg:h-[430px] lg:w-[430px] lg:justify-self-end"
        >
          {/* Outer glow halo */}
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full bg-gradient-to-tr from-[#7C5CFF]/35 via-[#22D3EE]/22 to-transparent blur-2xl"
          />

          {/* Orbit track ring */}
          <div
            aria-hidden="true"
            className="absolute inset-[14px] rounded-full border border-dashed border-[#22D3EE]/25 sm:inset-[16px] lg:inset-[18px]"
          />

          {/* Portrait with 135deg gradient ring (centered inside orbit) */}
          <div className="absolute inset-[34px] rounded-full bg-gradient-to-br from-[#7C5CFF] via-[#22D3EE]/70 to-[#7C5CFF] p-[3px] shadow-[0_20px_70px_rgba(124,92,255,0.32)] sm:inset-[40px] lg:inset-[46px]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0D1324]">
              <Image
                src={identity.photo.src}
                alt={identity.photo.alt}
                fill
                priority
                sizes="(max-width: 640px) 232px, (max-width: 1024px) 290px, 338px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/15"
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
            className="pointer-events-none absolute inset-[14px] z-20 sm:inset-[16px] lg:inset-[18px]"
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
                  className="glass-card glass-border-gradient pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium whitespace-nowrap text-[#E8ECF8] shadow-[0_8px_24px_rgba(6,9,19,0.75)] sm:px-3.5 sm:py-1.5 sm:text-[11px]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" />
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
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.22em] text-[#8B95B5] uppercase transition-colors hover:text-[#22D3EE] md:inline-flex"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#22D3EE]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
