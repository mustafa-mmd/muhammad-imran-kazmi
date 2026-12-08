"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export function Footer() {
  const { identity } = portfolioData;

  return (
    <footer className="border-t border-white/[0.08] bg-[#060913]/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1324] font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] text-[#E8ECF8] transition-colors hover:border-[#22D3EE]/50"
          >
            MI<span className="text-[#22D3EE]">K</span>
          </a>
          <p className="text-xs text-[#8B95B5]">
            © 2026 {identity.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-[#8B95B5]">
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#22D3EE]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1324] px-3.5 py-1.5 text-[#E8ECF8] transition-colors hover:border-[#7C5CFF]/60 hover:text-[#22D3EE]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
