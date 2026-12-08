"use client";

import { portfolioData } from "../data/portfolio";

export function MarqueeStrip() {
  const items = portfolioData.marqueeKeywords;

  return (
    <div
      aria-label="Core AI technologies and domains"
      className="marquee-wrapper relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--surface)] py-3.5 backdrop-blur-md sm:py-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20"
        style={{
          background:
            "linear-gradient(to right, var(--marquee-fade), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20"
        style={{
          background:
            "linear-gradient(to left, var(--marquee-fade), transparent)",
        }}
      />

      <div className="animate-marquee flex items-center gap-6 sm:gap-8">
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            aria-hidden={loopIdx === 1}
            className="flex shrink-0 items-center gap-6 sm:gap-8"
          >
            {items.map((keyword) => (
              <span
                key={`${loopIdx}-${keyword}`}
                className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase sm:gap-4 sm:text-sm"
              >
                <span className="brand-gradient-bg h-1.5 w-1.5 rounded-full" />
                <span className="transition-colors hover:text-[var(--text-main)]">
                  {keyword}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
