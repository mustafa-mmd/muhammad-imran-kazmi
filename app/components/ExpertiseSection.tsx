"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { portfolioData, type SkillGroup } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

function BentoSkillCard({
  group,
  index,
}: {
  group: SkillGroup;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpotlight({
      x: px * 100,
      y: py * 100,
      active: true,
    });

    // Subtle 3D tilt (max +-5 deg)
    rotateY.set((px - 0.5) * 9);
    rotateX.set((0.5 - py) * 9);
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
    rotateX.set(0);
    rotateY.set(0);
  };

  const spanClass =
    group.span === "wide" ? "md:col-span-2 lg:col-span-3" : "lg:col-span-2";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      style={{ perspective: 900 }}
      className={spanClass}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReduced
            ? undefined
            : { rotateX: springRotateX, rotateY: springRotateY }
        }
        className="glass-card relative h-full overflow-hidden rounded-2xl p-6 sm:p-7"
      >
        {/* Cursor-following spotlight border & ambient sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${spotlight.x}% ${spotlight.y}%, rgba(34, 211, 238, 0.16), rgba(124, 92, 255, 0.08) 45%, transparent 72%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            padding: "1px",
            background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(34, 211, 238, 0.7), rgba(124, 92, 255, 0.35) 50%, transparent 75%)`,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        <div className="relative z-10 flex h-full flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[#7C5CFF]">
              {group.number}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#E8ECF8] sm:text-2xl">
              {group.category}
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/[0.08] bg-[#141B33]/80 px-3 py-1.5 text-xs font-medium text-[#E8ECF8]/90 transition-colors hover:border-[#22D3EE]/40 hover:text-[#22D3EE]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"
    >
      <SectionHeading
        index="02"
        label="Expertise"
        title="Full-spectrum AI"
        accent="skills & stack."
        subtitle="From autonomous multi-agent workflows and deep learning frameworks to academic mentorship."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
        {portfolioData.skills.map((group, index) => (
          <BentoSkillCard key={group.category} group={group} index={index} />
        ))}
      </div>
    </section>
  );
}
