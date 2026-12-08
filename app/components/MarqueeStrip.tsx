"use client";

import { portfolioData } from "../data/portfolio";

export function MarqueeStrip() {
  const items = portfolioData.marqueeKeywords;

  return (
    <div
      aria-label="Core AI technologies and domains"
      className="marquee-wrapper relative overflow-hidden border-y border-white/[0.08] bg-[#0D1324]/70 py-4 backdrop-blur-md"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#060913] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#060913] to-transparent"
      />

      <div className="animate-marquee flex items-center gap-8">
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            aria-hidden={loopIdx === 1}
            className="flex shrink-0 items-center gap-8"
          >
            {items.map((keyword) => (
              <span
                key={`${loopIdx}-${keyword}`}
                className="flex items-center gap-4 font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-[#8B95B5] uppercase sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE]" />
                <span className="transition-colors hover:text-[#E8ECF8]">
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
