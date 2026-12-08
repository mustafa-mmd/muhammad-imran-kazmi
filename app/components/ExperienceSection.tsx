"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.7"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <SectionHeading
        index="03"
        label="Experience"
        title="Teaching, mentoring &"
        accent="agentic systems."
        subtitle="Academic leadership alongside hands-on production engineering of autonomous LLM workflows."
      />

      <div ref={timelineRef} className="relative pl-7 md:pl-0">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-[var(--border-subtle)] md:left-1/2 md:-translate-x-1/2"
        />

        {/* Scroll-drawn gradient line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, transformOrigin: "top" }}
          className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--secondary)] to-[var(--primary)] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8 md:space-y-12">
          {portfolioData.experience.map((item, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={`${item.role}-${item.organization}`}
                className="relative md:grid md:grid-cols-2 md:gap-12"
              >
                {/* Timeline node dot */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 -left-[27px] z-10 flex h-5 w-5 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-solid)] shadow-sm md:left-1/2 md:-translate-x-1/2"
                >
                  {item.isPresent ? (
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                  )}
                </div>

                {/* Alternating card placement on desktop */}
                <motion.article
                  initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`glass-card glass-border-gradient rounded-2xl p-5 sm:p-7 ${
                    isLeft
                      ? "md:col-start-1 md:mr-2"
                      : "md:col-start-2 md:ml-2"
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--elevated)] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[var(--text-main)]">
                      {item.isPresent && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      )}
                      {item.period}
                    </span>

                    <Briefcase className="h-4 w-4 text-[var(--primary-text)]" />
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text-main)] sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--secondary-text)]">
                    {item.organization}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
