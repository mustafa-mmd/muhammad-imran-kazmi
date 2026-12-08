"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { portfolioData, type StatItem } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

function RevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    if (!inView || stat.numericValue === undefined || prefersReduced) return;

    const target = stat.numericValue;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * target));
      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, stat.numericValue]);

  const displayedValue =
    stat.numericValue !== undefined
      ? `${prefersReduced ? stat.numericValue : inView ? count : 0}${stat.suffix ?? ""}`
      : stat.value;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card glass-border-gradient group rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
    >
      <div className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight sm:text-5xl">
        <span className="brand-gradient-text">{displayedValue}</span>
      </div>
      <p className="mt-2.5 text-sm leading-snug text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-main)] sm:mt-3">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function AboutSection() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const words = portfolioData.summary.split(" ");

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.88", "end 0.52"],
  });

  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <SectionHeading
        index="01"
        label="About"
        title="Research depth meets"
        accent="agentic engineering."
        subtitle="Bridging academic rigor in Generative AI with production-ready autonomous systems."
      />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-12">
        {/* Word-by-word scroll reveal summary */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10">
          <p
            ref={textRef}
            className="flex flex-wrap gap-x-[0.34em] gap-y-1 text-base leading-relaxed font-normal text-[var(--text-main)] sm:text-lg lg:text-xl"
          >
            {prefersReduced
              ? portfolioData.summary
              : words.map((word, idx) => {
                  const start = idx / words.length;
                  const end = Math.min(start + 1.5 / words.length, 1);
                  return (
                    <RevealWord
                      key={`${word}-${idx}`}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                    />
                  );
                })}
          </p>
        </div>

        {/* 4 Count-up Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portfolioData.stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
