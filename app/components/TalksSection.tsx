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
      "border-[#22D3EE]/40 bg-[#22D3EE]/12 text-[#22D3EE]",
    Icon: Wrench,
  },
  Speaker: {
    badgeClass:
      "border-[#7C5CFF]/45 bg-[#7C5CFF]/15 text-[#B4A3FF]",
    Icon: Mic,
  },
  Judge: {
    badgeClass:
      "border-emerald-400/40 bg-emerald-400/12 text-emerald-300",
    Icon: Gavel,
  },
  "Guest of Honour": {
    badgeClass:
      "border-[#F5B544]/45 bg-[#F5B544]/15 text-[#F5B544]",
    Icon: Award,
  },
};

export function TalksSection() {
  return (
    <section
      id="talks"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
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
              className={`glass-card relative flex flex-col justify-between rounded-2xl p-6 transition-shadow duration-300 ${
                talk.is2026
                  ? "glass-border-gradient shadow-[0_12px_40px_rgba(124,92,255,0.14)]"
                  : ""
              }`}
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium ${badgeClass}`}
                  >
                    <Icon className="h-3 w-3" />
                    {talk.role}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141B33] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#8B95B5]">
                    <Calendar className="h-3 w-3 text-[#22D3EE]" />
                    {talk.date}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-lg leading-snug font-bold text-[#E8ECF8]">
                  {talk.title}
                </h3>
                <p className="mt-2 text-sm text-[#8B95B5]">{talk.venue}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs">
                <span className="text-[#8B95B5]">
                  {talk.note ?? "Community & Academic Engagement"}
                </span>
                {talk.is2026 && (
                  <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-widest text-[#22D3EE] uppercase">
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
