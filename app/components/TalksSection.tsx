"use client";

import { motion } from "framer-motion";
import { Award, Calendar, Gavel, Mic, Wrench } from "lucide-react";
import { portfolioData, type TalkRole } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

const roleMeta: Record<
  TalkRole,
  { badgeClass: string; Icon: typeof Mic }
> = {
  Trainer: {
    badgeClass:
      "border-[var(--secondary-border)] bg-[var(--secondary-soft)] text-[var(--secondary-text)]",
    Icon: Wrench,
  },
  Speaker: {
    badgeClass:
      "border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--primary-text)]",
    Icon: Mic,
  },
  Judge: {
    badgeClass:
      "border-[var(--emerald-border)] bg-[var(--emerald-soft)] text-[var(--emerald-text)]",
    Icon: Gavel,
  },
  "Guest of Honour": {
    badgeClass:
      "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]",
    Icon: Award,
  },
};

export function TalksSection() {
  return (
    <section
      id="talks"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28"
    >
      <SectionHeading
        index="05"
        label="Talks & Workshops"
        title="Workshops, seminars &"
        accent="judging."
        subtitle="Sharing practical agentic AI and machine learning insights across conferences, universities, and national hackathons."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {portfolioData.talks.map((talk, index) => {
          const { badgeClass, Icon } = roleMeta[talk.role];

          return (
            <motion.article
              key={`${talk.title}-${talk.date}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -5 }}
              className={`glass-card relative flex flex-col justify-between rounded-2xl p-5 transition-shadow duration-300 sm:p-6 ${
                talk.is2026 ? "glass-border-gradient" : ""
              }`}
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold ${badgeClass}`}
                  >
                    <Icon className="h-3 w-3" />
                    {talk.role}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--elevated)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-muted)]">
                    <Calendar className="h-3 w-3 text-[var(--secondary-text)]" />
                    {talk.date}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-lg leading-snug font-bold text-[var(--text-main)]">
                  {talk.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {talk.venue}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs">
                <span className="text-[var(--text-muted)]">
                  {talk.note ?? "Community & Academic Engagement"}
                </span>
                {talk.is2026 && (
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold tracking-widest text-[var(--secondary-text)] uppercase">
                    2026
                  </span>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
