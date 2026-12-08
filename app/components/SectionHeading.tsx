"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  accent?: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  accent,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:mb-16 md:flex-row md:items-end md:gap-6"
    >
      <div>
        <p className="mb-2.5 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.22em] text-[var(--secondary-text)] uppercase sm:mb-3">
          {index} / {label}
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-[var(--text-main)]">
          {title}{" "}
          {accent ? <span className="brand-gradient-text">{accent}</span> : null}
        </h2>
      </div>
      {subtitle ? (
        <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
