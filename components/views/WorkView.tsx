"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { WORK_CASE_STUDIES, type WorkCaseStudy } from "@/lib/data/portfolio";

function WireframePreview({
  type,
}: {
  type: WorkCaseStudy["wireframeType"];
}) {
  if (type === "harvesting-arm") {
    return (
      <svg viewBox="0 0 240 100" className="h-24 w-full" fill="none">
        <path
          d="M28 84 L62 52 L118 32 L176 44"
          stroke="rgba(167, 243, 208, 0.72)"
          strokeWidth="1.25"
        />
        <circle cx="28" cy="84" r="4" stroke="rgba(244,244,240,0.65)" strokeWidth="1.25" />
        <circle cx="62" cy="52" r="4" stroke="rgba(244,244,240,0.65)" strokeWidth="1.25" />
        <circle cx="118" cy="32" r="4" stroke="rgba(244,244,240,0.65)" strokeWidth="1.25" />
        <path
          d="M176 34 L196 28 M176 54 L196 60 M198 44 A12 12 0 1 0 198 44.1"
          stroke="rgba(167, 243, 208, 0.85)"
          strokeWidth="1.2"
        />
        <path
          d="M28 84 A96 96 0 0 1 196 24"
          stroke="rgba(255,255,255,0.16)"
          strokeDasharray="3 4"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (type === "heelmate") {
    return (
      <svg viewBox="0 0 240 100" className="h-24 w-full" fill="none">
        <path
          d="M44 62 C44 36, 98 24, 152 28 C186 30, 204 42, 202 58 C200 74, 168 80, 128 76 C84 72, 44 82, 44 62 Z"
          stroke="rgba(253, 186, 116, 0.72)"
          strokeWidth="1.25"
        />
        <circle cx="72" cy="58" r="7" stroke="rgba(253, 186, 116, 0.85)" strokeWidth="1.2" />
        <circle cx="122" cy="50" r="6" stroke="rgba(253, 186, 116, 0.85)" strokeWidth="1.2" />
        <circle cx="172" cy="48" r="7" stroke="rgba(253, 186, 116, 0.85)" strokeWidth="1.2" />
        <circle cx="72" cy="58" r="14" stroke="rgba(253, 186, 116, 0.25)" strokeDasharray="2 3" />
        <circle cx="172" cy="48" r="14" stroke="rgba(253, 186, 116, 0.25)" strokeDasharray="2 3" />
      </svg>
    );
  }

  if (type === "teachbetter") {
    return (
      <svg viewBox="0 0 240 100" className="h-24 w-full" fill="none">
        <rect x="20" y="38" width="42" height="24" rx="4" stroke="rgba(147, 197, 253, 0.75)" strokeWidth="1.2" />
        <rect x="98" y="20" width="46" height="22" rx="4" stroke="rgba(147, 197, 253, 0.75)" strokeWidth="1.2" />
        <rect x="98" y="58" width="46" height="22" rx="4" stroke="rgba(129, 140, 248, 0.75)" strokeWidth="1.2" />
        <rect x="178" y="38" width="42" height="24" rx="4" stroke="rgba(147, 197, 253, 0.75)" strokeWidth="1.2" />
        <path
          d="M62 50 L98 31 M62 50 L98 69 M144 31 L178 50 M144 69 L178 50"
          stroke="rgba(147, 197, 253, 0.45)"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 100" className="h-24 w-full" fill="none">
      <path
        d="M54 68 L142 52 L178 34 L188 46 L154 68 L62 82 Z"
        stroke="rgba(203, 213, 225, 0.75)"
        strokeWidth="1.25"
      />
      <path
        d="M72 78 C66 88, 86 88, 92 76"
        stroke="rgba(203, 213, 225, 0.65)"
        strokeWidth="1.2"
      />
      <path
        d="M174 32 L192 24 L198 38 L184 44"
        stroke="rgba(203, 213, 225, 0.55)"
        strokeDasharray="2 2"
        strokeWidth="1.1"
      />
      <line x1="24" y1="22" x2="216" y2="22" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 4" />
    </svg>
  );
}

export default function WorkView() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const lastMoveRef = useRef<{ x: number; t: number }>({ x: 0, t: 0 });

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const rawRotate = useMotionValue(0);

  const previewX = useSpring(rawX, { stiffness: 320, damping: 30, mass: 0.45 });
  const previewY = useSpring(rawY, { stiffness: 320, damping: 30, mass: 0.45 });
  const previewRotate = useSpring(rawRotate, {
    stiffness: 260,
    damping: 22,
  });

  const hoveredStudy =
    WORK_CASE_STUDIES.find((s) => s.id === hoveredId) ?? null;

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    const dt = Math.max(8, now - lastMoveRef.current.t);
    const dx = e.clientX - lastMoveRef.current.x;
    const vx = (dx / dt) * 16;

    lastMoveRef.current = { x: e.clientX, t: now };

    rawX.set(e.clientX + 26);
    rawY.set(e.clientY - 90);
    rawRotate.set(Math.max(-10, Math.min(10, vx * 0.04 * 12)));
  };

  return (
    <div
      onMouseMove={handleContainerMouseMove}
      onMouseLeave={() => {
        setHoveredId(null);
        rawRotate.set(0);
      }}
      className="relative min-h-screen overflow-x-clip bg-[#08080a] text-[#f4f4f0]"
    >
      {/* Full-bleed Fixed Ambient Radial Gradient Layers */}
      {WORK_CASE_STUDIES.map((study) => (
        <div
          key={`ambient-${study.id}`}
          aria-hidden="true"
          style={{
            background: `radial-gradient(62% 58% at 52% 45%, ${study.ambientGlow} 0%, rgba(8, 8, 10, 0) 75%)`,
          }}
          className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-700 ease-out ${
            hoveredId === study.id ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Floating Cursor-Following Velocity Preview Card (Desktop) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: previewX,
          y: previewY,
          rotate: previewRotate,
        }}
        animate={{
          opacity: hoveredStudy ? 1 : 0,
          scale: hoveredStudy ? 1 : 0.92,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-40 hidden h-[180px] w-[280px] overflow-hidden rounded-xl border border-white/[0.14] bg-[#0b0c10]/85 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl md:flex md:flex-col md:justify-between"
      >
        {hoveredStudy && (
          <>
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase">
              <span>{hoveredStudy.index} / CAD &amp; Spec</span>
              <span>{hoveredStudy.year}</span>
            </div>

            <WireframePreview type={hoveredStudy.wireframeType} />

            <p className="truncate font-mono text-[10px] tracking-[0.14em] text-[#f4f4f0] uppercase">
              {hoveredStudy.specBadge}
            </p>
          </>
        )}
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-24 pr-12 md:px-14 md:pr-16 lg:px-20">
        {/* Darkroom Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              02 / The Darkroom · Selected Work
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.96] tracking-[-0.03em] text-[#f4f4f0]">
              Case Studies &amp;{" "}
              <em className="italic text-[#f4f4f0]/80">Physical Systems</em>
            </h1>
          </div>
          <p className="max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300 md:text-base">
            Hover any plate to inspect mechanical schematics; select a row to
            expand architecture constraints and verification outcomes.
          </p>
        </div>

        {/* Full-Width Editorial Index Rows */}
        <div className="border-b border-white/[0.08]">
          {WORK_CASE_STUDIES.map((study) => {
            const isHovered = hoveredId === study.id;
            const isExpanded = expandedId === study.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <div
                key={study.id}
                onMouseEnter={() => setHoveredId(study.id)}
                className={`border-t border-white/[0.08] transition-opacity duration-300 ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <button
                  type="button"
                  data-cursor="VIEW"
                  aria-expanded={isExpanded}
                  onClick={() =>
                    setExpandedId(isExpanded ? null : study.id)
                  }
                  className="group flex w-full flex-col gap-6 py-8 text-left transition-transform duration-300 md:flex-row md:items-center md:justify-between md:py-10"
                >
                  <div className="flex items-baseline gap-6 md:gap-8">
                    <span className="font-mono text-xs tracking-[0.2em] text-slate-400 transition-colors group-hover:text-[#f4f4f0]">
                      {study.index}
                    </span>
                    <div>
                      <h2 className="font-serif text-3xl leading-[0.98] tracking-[-0.02em] text-[#f4f4f0] transition-transform duration-300 group-hover:translate-x-1.5 md:text-5xl">
                        {study.title}
                      </h2>
                      <p className="mt-2.5 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                        {study.context}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 pl-9 md:justify-end md:pl-0">
                    <div className="text-left md:text-right">
                      <span className="block font-serif text-base italic text-[#f4f4f0]/80">
                        {study.category}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] tracking-[0.18em] text-slate-400">
                        {study.year}
                      </span>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isExpanded
                          ? "rotate-180 border-white/[0.28] bg-[#f4f4f0] text-[#08080a]"
                          : "border-white/[0.1] bg-white/[0.03] text-[#94a3b8] group-hover:border-white/[0.25] group-hover:text-[#f4f4f0]"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={1.25} />
                    </span>
                  </div>
                </button>

                {/* Inline Accordion Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 border-t border-white/[0.06] p-6 md:grid-cols-3 md:p-8 md:pl-14">
                        <div>
                          <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                            01 / <em className="font-serif text-sm normal-case italic text-[#f4f4f0]">Problem</em>
                          </p>
                          <p className="mt-3 max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300">
                            {study.challenge}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                            02 / <em className="font-serif text-sm normal-case italic text-[#f4f4f0]">Architecture</em>
                          </p>
                          <p className="mt-3 max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300">
                            {study.architecture}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                            03 / <em className="font-serif text-sm normal-case italic text-[#f4f4f0]">Outcome</em>
                          </p>
                          <p className="mt-3 max-w-[60ch] font-sans text-[15px] leading-[1.65] text-[#f4f4f0]/90">
                            {study.outcome}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            {study.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
