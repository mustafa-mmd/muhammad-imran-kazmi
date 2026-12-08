"use client";

import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export function Footer() {
  const { identity } = portfolioData;

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface)] py-8 backdrop-blur-md sm:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <a
            href="#hero"
            aria-label="Back to top"
            className="glass-border-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-solid)] font-[family-name:var(--font-display)] text-sm font-bold tracking-[0.14em] text-[var(--text-main)] shadow-sm transition-transform hover:scale-105"
          >
            MI<span className="text-[var(--secondary-text)]">K</span>
          </a>
          <p className="text-xs text-[var(--text-muted)]">
            © 2026 {identity.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[var(--text-muted)] sm:gap-6">
          <a
            href="/api/cv"
            download="Muhammad-Imran-Kazmi-CV.docx"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--primary-text)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>

          <a
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[var(--secondary-text)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-solid)] px-3.5 py-1.5 text-[var(--text-main)] shadow-sm transition-colors hover:border-[var(--primary-border)] hover:text-[var(--secondary-text)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
