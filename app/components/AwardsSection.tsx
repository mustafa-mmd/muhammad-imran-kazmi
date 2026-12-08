"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function AwardsSection() {
  return (
    <section
      id="awards"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <SectionHeading
        index="07"
        label="Honours & Awards"
        title="Recognized for"
        accent="teaching & scholarship."
        subtitle="Academic distinctions, national scholarships, and institutional awards across teaching and research."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioData.awards.map((award, index) => (
          <motion.article
            key={award.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="award-card glass-card group relative overflow-hidden rounded-2xl border border-[var(--accent-border)] p-5 transition-colors"
          >
            {/* Hover sweep shimmer */}
            <div
              aria-hidden="true"
              className="award-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 opacity-0"
              style={{
                background:
                  "linear-gradient(to right, transparent, var(--accent-soft), transparent)",
              }}
            />

            <div className="relative z-10 flex h-full flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
                  <Trophy className="h-4 w-4" />
                </span>
                {award.highlight ? (
                  <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[var(--accent-text)]">
                    {award.highlight}
                  </span>
                ) : null}
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-base leading-snug font-bold text-[var(--text-main)]">
                  {award.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {award.context}
                </p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
