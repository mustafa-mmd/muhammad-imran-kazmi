"use client";

import { motion } from "framer-motion";
import { BadgeCheck, GraduationCap } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function EducationCertsSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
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
          <div className="mb-6 flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[#22D3EE] uppercase">
            <GraduationCap className="h-4 w-4" />
            <span>Academic Timeline</span>
          </div>

          <div className="relative space-y-5 pl-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[#7C5CFF] via-[#22D3EE]/40 to-white/10"
            />

            {portfolioData.education.map((edu, index) => (
              <motion.div
                key={`${edu.degree}-${edu.institution}`}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-card relative rounded-2xl p-5 transition-colors hover:border-[#7C5CFF]/35"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[23px] h-3 w-3 rounded-full border-2 border-[#060913] ${
                    edu.inProgress
                      ? "bg-[#22D3EE] shadow-[0_0_12px_#22D3EE]"
                      : "bg-[#7C5CFF]"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#E8ECF8] sm:text-lg">
                    {edu.degree}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] ${
                      edu.inProgress
                        ? "border border-[#22D3EE]/40 bg-[#22D3EE]/12 text-[#22D3EE]"
                        : "border border-white/10 bg-[#141B33] text-[#8B95B5]"
                    }`}
                  >
                    {edu.yearOrStatus}
                  </span>
                </div>

                <p className="mt-1 text-sm text-[#8B95B5]">{edu.institution}</p>
                <p className="mt-2 font-[family-name:var(--font-mono)] text-xs text-[#E8ECF8]/80">
                  {edu.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Certification Cards */}
        <div>
          <div className="mb-6 flex items-center gap-2.5 font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[#7C5CFF] uppercase">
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
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#E8ECF8]">
                    {cert.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-white/10 bg-[#141B33] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#22D3EE]">
                    {cert.year}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8B95B5]">
                  <span>{cert.issuer}</span>
                  {cert.detail ? (
                    <span className="font-[family-name:var(--font-mono)] text-[#E8ECF8]/80">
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
