"use client";

import { motion } from "framer-motion";
import { BadgeCheck, GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function EducationCertsSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <SectionHeading
        index="06"
        label="Education & Credentials"
        title="Academic foundation &"
        accent="certifications."
        subtitle="Continuous scholarship from foundational computer science to doctoral research in Generative AI."
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
        {/* Left: Vertical Education Stepper */}
        <div>
          <div className="mb-6 flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-[var(--secondary-text)] uppercase">
            <GraduationCap className="h-4 w-4" />
            <span>Academic Timeline</span>
          </div>

          <div className="relative space-y-5 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-[var(--primary)] via-[var(--secondary)] to-[var(--border-subtle)]"
            />

            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={`${edu.degree}-${edu.institution}`}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-card relative rounded-2xl p-5 transition-colors hover:border-[var(--primary-border)]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[24px] h-3.5 w-3.5 rounded-full border-2 border-[var(--timeline-dot-border)] ${
                    edu.inProgress
                      ? "bg-[var(--secondary)] shadow-[0_0_12px_var(--secondary)]"
                      : "bg-[var(--primary)]"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--text-main)] sm:text-lg">
                    {edu.degree}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${
                      edu.inProgress
                        ? "border border-[var(--secondary-border)] bg-[var(--secondary-soft)] text-[var(--secondary-text)]"
                        : "border border-[var(--border-subtle)] bg-[var(--elevated)] text-[var(--text-muted)]"
                    }`}
                  >
                    {edu.yearOrStatus}
                  </span>
                </div>

                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {edu.institution}
                </p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xs font-medium text-[var(--text-secondary)]">
                  {edu.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Certification Cards */}
        <div>
          <div className="mb-6 flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.2em] text-[var(--primary-text)] uppercase">
            <BadgeCheck className="h-4 w-4" />
            <span>Professional Certifications</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {portfolioData.certifications.map((cert, index) => (
              <motion.article
                key={`${cert.title}-${cert.issuer}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -3 }}
                className="glass-card glass-border-gradient flex flex-col justify-between gap-3 rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text-main)]">
                    {cert.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--elevated)] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[var(--secondary-text)]">
                    {cert.year}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>{cert.issuer}</span>
                  {cert.detail ? (
                    <span className="font-[family-name:var(--font-mono)] font-medium text-[var(--text-secondary)]">
                      {cert.detail}
                    </span>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
