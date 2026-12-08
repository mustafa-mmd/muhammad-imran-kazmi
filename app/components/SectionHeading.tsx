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
      className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
    >
      <div>
        <p className="mb-3 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.24em] text-[#22D3EE] uppercase">
          {index} / {label}
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-bold tracking-tight text-[#E8ECF8]">
          {title}{" "}
          {accent ? <span className="brand-gradient-text">{accent}</span> : null}
        </h2>
      </div>
      {subtitle ? (
        <p className="max-w-md text-sm leading-relaxed text-[#8B95B5] md:text-base">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
