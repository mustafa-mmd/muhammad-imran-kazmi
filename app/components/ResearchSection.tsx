"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Cpu } from "lucide-react";
import { portfolioData } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

const networkNodes = [
  { id: "in-1", x: 56, y: 72, layer: 0 },
  { id: "in-2", x: 56, y: 150, layer: 0 },
  { id: "in-3", x: 56, y: 228, layer: 0 },
  { id: "h1-1", x: 170, y: 58, layer: 1 },
  { id: "h1-2", x: 170, y: 122, layer: 1 },
  { id: "h1-3", x: 170, y: 186, layer: 1 },
  { id: "h1-4", x: 170, y: 244, layer: 1 },
  { id: "h2-1", x: 290, y: 92, layer: 2 },
  { id: "h2-2", x: 290, y: 150, layer: 2 },
  { id: "h2-3", x: 290, y: 208, layer: 2 },
  { id: "out-1", x: 396, y: 150, layer: 3 },
];

const edges: Array<[number, number]> = [
  [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6],
  [0, 5], [2, 4],
  [3, 7], [3, 8], [4, 7], [4, 8], [5, 8], [5, 9], [6, 8], [6, 9],
  [7, 10], [8, 10], [9, 10],
];

export function ResearchSection() {
  const prefersReduced = useReducedMotion();
  const [selectedInterest, setSelectedInterest] = useState<string>(
    portfolioData.research.interests[0]
  );

  return (
    <section
      id="research"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <SectionHeading
        index="04"
        label="Research"
        title="AI-driven"
        accent="Healthcare Informatics."
        subtitle="Applying deep learning, predictive analytics, and medical image processing to clinical decision-making."
      />

      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Focus & Interest Chips */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-card glass-border-gradient rounded-3xl p-7 sm:p-9"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#22D3EE]/10 px-3.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#22D3EE]">
            <Activity className="h-3.5 w-3.5" />
            <span>RESEARCH FOCUS</span>
          </div>

          <p className="text-base leading-relaxed text-[#E8ECF8]/95 sm:text-lg">
            {portfolioData.research.focus}
          </p>

          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <p className="mb-3 flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] text-[#8B95B5] uppercase">
              <Cpu className="h-3.5 w-3.5 text-[#7C5CFF]" />
              <span>Core Research Interests</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {portfolioData.research.interests.map((interest) => {
                const isSelected = selectedInterest === interest;
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => setSelectedInterest(interest)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      isSelected
                        ? "border-[#22D3EE]/60 bg-gradient-to-r from-[#7C5CFF]/25 to-[#22D3EE]/20 text-[#E8ECF8] shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                        : "border-white/10 bg-[#141B33]/70 text-[#8B95B5] hover:border-[#7C5CFF]/45 hover:text-[#E8ECF8]"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right: Animated Neural Network + ECG Pulse SVG */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="mb-4 flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] text-[#8B95B5]">
            <span>NEURAL DIAGNOSTIC TOPOLOGY</span>
            <span className="text-[#22D3EE]">{selectedInterest}</span>
          </div>

          <svg
            viewBox="0 0 450 300"
            role="img"
            aria-label="Animated neural network and healthcare ECG diagnostic pulse diagram"
            className="h-auto w-full"
          >
            <defs>
              <linearGradient id="nn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7C5CFF" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <filter id="pulse-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle background grid */}
            <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
              <line x1="0" y1="75" x2="450" y2="75" />
              <line x1="0" y1="150" x2="450" y2="150" />
              <line x1="0" y1="225" x2="450" y2="225" />
              <line x1="112" y1="0" x2="112" y2="300" />
              <line x1="225" y1="0" x2="225" y2="300" />
              <line x1="337" y1="0" x2="337" y2="300" />
            </g>

            {/* Neural Edges */}
            {edges.map(([fromIdx, toIdx], idx) => {
              const a = networkNodes[fromIdx];
              const b = networkNodes[toIdx];
              return (
                <motion.line
                  key={`${fromIdx}-${toIdx}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="url(#nn-grad)"
                  strokeOpacity={0.32}
                  strokeWidth={1.3}
                  animate={
                    prefersReduced
                      ? undefined
                      : { strokeOpacity: [0.16, 0.58, 0.16] }
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    delay: (idx % 6) * 0.25,
                    ease: "easeInOut",
                  }}
                />
              );
            })}

            {/* ECG Pulse Waveform across center */}
            <motion.path
              d="M 16 266 L 106 266 L 122 252 L 134 278 L 150 226 L 166 286 L 182 250 L 196 266 L 265 266 L 280 254 L 292 276 L 308 232 L 322 284 L 336 254 L 348 266 L 434 266"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#pulse-glow)"
              initial={{ pathLength: prefersReduced ? 1 : 0, opacity: 0.9 }}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      pathLength: [0.15, 1, 1],
                      opacity: [0.45, 1, 0.45],
                    }
              }
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Network Nodes */}
            {networkNodes.map((node, i) => (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.layer === 3 ? 11 : 7}
                  fill="#0D1324"
                  stroke={node.layer >= 2 ? "#22D3EE" : "#7C5CFF"}
                  strokeWidth={2}
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          scale: [1, 1.15, 1],
                          opacity: [0.85, 1, 0.85],
                        }
                  }
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: i * 0.16,
                  }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.layer === 3 ? 4 : 2.5}
                  fill={node.layer >= 2 ? "#22D3EE" : "#7C5CFF"}
                />
              </g>
            ))}
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
