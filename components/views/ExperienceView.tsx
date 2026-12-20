"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EXPERIENCE_ENTRIES, type ExperienceEntry } from "@/lib/data/portfolio";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = Math.max(0, Math.floor(value * 0.65));
    const duration = 520;
    const t0 = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + (value - start) * eased));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="font-mono text-2xl font-medium tabular-nums text-[#f4f4f0] md:text-3xl">
      {display}
      <span className="ml-0.5 text-sm text-[#38bdf8]">{suffix}</span>
    </span>
  );
}

function TelemetrySchematic({
  schematic,
}: {
  schematic: ExperienceEntry["schematic"];
}) {
  if (schematic === "teachbetter") {
    return (
      <svg viewBox="0 0 460 320" className="h-full w-full" fill="none">
        {/* Background Telemetry Grid */}
        <path
          d="M0 80 H460 M0 160 H460 M0 240 H460 M115 0 V320 M230 0 V320 M345 0 V320"
          stroke="rgba(56, 189, 248, 0.08)"
          strokeWidth="1"
        />

        {/* Animated Connection Paths */}
        <motion.path
          d="M78 130 H148 M194 130 H258 M316 114 L366 78 M316 146 L366 182"
          stroke="#38bdf8"
          strokeWidth="1.4"
          initial={{ pathLength: 0, opacity: 0.3 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* PyMuPDF + JSON-Schema Grading Branch */}
        <motion.path
          d="M287 160 V236 H366"
          stroke="#818cf8"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        />

        {/* Pulsing Signal Dots */}
        <motion.circle
          r="3.2"
          fill="#38bdf8"
          animate={{ cx: [78, 148, 258, 366], cy: [130, 130, 130, 78] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          r="3"
          fill="#818cf8"
          animate={{ cx: [287, 287, 366], cy: [160, 236, 236] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
        />

        {/* Nodes */}
        <g fontFamily="var(--font-mono)" fontSize="9.5" fill="#f4f4f0">
          <rect x="20" y="106" width="58" height="48" rx="6" fill="#071021" stroke="rgba(56,189,248,0.45)" />
          <text x="49" y="134" textAnchor="middle">Client</text>

          <rect x="118" y="108" width="76" height="44" rx="6" fill="#071021" stroke="rgba(129,140,248,0.5)" />
          <text x="156" y="128" textAnchor="middle" fill="#38bdf8">WebSocket</text>
          <text x="156" y="142" textAnchor="middle" fontSize="8" fill="#94a3b8">Bidirectional</text>

          <rect x="228" y="102" width="88" height="56" rx="6" fill="#09152b" stroke="rgba(56,189,248,0.6)" />
          <text x="272" y="127" textAnchor="middle">FastAPI</text>
          <text x="272" y="142" textAnchor="middle" fontSize="8" fill="#818cf8">Async Core</text>

          <rect x="366" y="54" width="78" height="46" rx="6" fill="#071021" stroke="rgba(56,189,248,0.45)" />
          <text x="405" y="75" textAnchor="middle">RAG + Redis</text>
          <text x="405" y="89" textAnchor="middle" fontSize="8" fill="#94a3b8">Context Cache</text>

          <rect x="366" y="158" width="78" height="46" rx="6" fill="#071021" stroke="rgba(129,140,248,0.5)" />
          <text x="405" y="179" textAnchor="middle">OpenAI API</text>
          <text x="405" y="193" textAnchor="middle" fontSize="8" fill="#94a3b8">Socratic Turn</text>

          <rect x="366" y="216" width="78" height="46" rx="6" fill="#071021" stroke="rgba(129,140,248,0.45)" />
          <text x="405" y="236" textAnchor="middle">PyMuPDF</text>
          <text x="405" y="250" textAnchor="middle" fontSize="8" fill="#94a3b8">JSON-Schema</text>
        </g>
      </svg>
    );
  }

  if (schematic === "baker-hughes") {
    return (
      <svg viewBox="0 0 460 320" className="h-full w-full" fill="none">
        <path
          d="M24 238 H436 M24 72 V238 M160 72 V238 M300 72 V238"
          stroke="rgba(56, 189, 248, 0.14)"
          strokeWidth="1"
        />

        {/* Phase Labels */}
        <g fontFamily="var(--font-mono)" fontSize="9" fill="#64748b">
          <text x="92" y="64" textAnchor="middle">STARTUP</text>
          <text x="230" y="64" textAnchor="middle">STEADY-STATE</text>
          <text x="368" y="64" textAnchor="middle">SHUTDOWN</text>
        </g>

        {/* Anomaly Threshold Line */}
        <line
          x1="24"
          y1="118"
          x2="436"
          y2="118"
          stroke="rgba(129, 140, 248, 0.45)"
          strokeDasharray="4 4"
        />

        {/* NASA CMAPSS Waveform */}
        <motion.path
          d="M24 218 C52 212, 72 152, 98 164 C122 175, 138 158, 160 160 C205 162, 248 156, 300 158 C332 158, 344 102, 366 132 C388 162, 412 204, 436 220"
          stroke="#38bdf8"
          strokeWidth="1.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Secondary Residual Trace */}
        <motion.path
          d="M24 228 L96 192 L160 198 L300 194 L356 142 L436 228"
          stroke="#818cf8"
          strokeWidth="1.1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, delay: 0.15 }}
        />

        {/* Anomaly Spike Pulse */}
        <motion.circle
          cx="358"
          cy="122"
          r="5"
          stroke="#38bdf8"
          strokeWidth="1.5"
          animate={{ r: [4, 11, 4], opacity: [1, 0.25, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />

        {/* Pipeline Footer */}
        <g fontFamily="var(--font-mono)" fontSize="9.5" fill="#f4f4f0">
          <rect x="24" y="258" width="124" height="36" rx="6" fill="#071021" stroke="rgba(56,189,248,0.4)" />
          <text x="86" y="280" textAnchor="middle">NASA CMAPSS</text>

          <rect x="172" y="258" width="116" height="36" rx="6" fill="#071021" stroke="rgba(129,140,248,0.45)" />
          <text x="230" y="280" textAnchor="middle">Anomaly Engine</text>

          <rect x="312" y="258" width="124" height="36" rx="6" fill="#071021" stroke="rgba(56,189,248,0.4)" />
          <text x="374" y="280" textAnchor="middle">Grafana Stream</text>
        </g>
      </svg>
    );
  }

  if (schematic === "nit") {
    return (
      <svg viewBox="0 0 460 320" className="h-full w-full" fill="none">
        {/* CAD Orthographic Grid */}
        <path
          d="M40 60 H420 M40 160 H420 M40 260 H420 M110 30 V290 M230 30 V290 M350 30 V290"
          stroke="rgba(56, 189, 248, 0.1)"
          strokeWidth="1"
        />

        {/* Geometric CAD / Ergonomic Arc */}
        <motion.circle
          cx="230"
          cy="160"
          r="84"
          stroke="#38bdf8"
          strokeWidth="1.3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9 }}
        />
        <motion.rect
          x="146"
          y="76"
          width="168"
          height="168"
          stroke="rgba(129, 140, 248, 0.55)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.95, delay: 0.1 }}
        />
        <motion.path
          d="M110 232 C164 108, 296 108, 350 232"
          stroke="#f4f4f0"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />
        <motion.circle
          cx="230"
          cy="138"
          r="4"
          fill="#38bdf8"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />

        <g fontFamily="var(--font-mono)" fontSize="9" fill="#94a3b8">
          <text x="230" y="282" textAnchor="middle">
            ERGONOMIC ENVELOPE · CNC · 3D PRINT · LASER FAB
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 460 320" className="h-full w-full" fill="none">
      {/* Reach Envelope */}
      <motion.path
        d="M84 244 A175 175 0 0 1 364 112"
        stroke="rgba(56, 189, 248, 0.28)"
        strokeDasharray="4 4"
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9 }}
      />
      {/* Kinematic Linkage */}
      <motion.path
        d="M84 244 L144 156 L246 112 L342 138"
        stroke="#38bdf8"
        strokeWidth="1.8"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.85 }}
      />
      <circle cx="84" cy="244" r="6" fill="#071021" stroke="#f4f4f0" strokeWidth="1.4" />
      <circle cx="144" cy="156" r="5" fill="#071021" stroke="#38bdf8" strokeWidth="1.4" />
      <circle cx="246" cy="112" r="5" fill="#071021" stroke="#818cf8" strokeWidth="1.4" />
      <motion.circle
        cx="342"
        cy="138"
        r="7"
        stroke="#38bdf8"
        strokeWidth="1.4"
        animate={{ r: [6, 12, 6], opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />

      {/* 3-FSR Telemetry Inset */}
      <g fontFamily="var(--font-mono)" fontSize="9" fill="#94a3b8">
        <rect x="260" y="206" width="164" height="72" rx="8" fill="#071021" stroke="rgba(129,140,248,0.4)" />
        <text x="274" y="228" fill="#f4f4f0">HEELMATE · 3x FSR</text>
        <text x="274" y="246" fill="#38bdf8">CH01 / CH02 / CH03</text>
        <text x="274" y="264" fill="#64748b">HAPTIC GAIT LOOP</text>
      </g>
    </svg>
  );
}

export default function ExperienceView({
  scrollContainerRef: _scrollContainerRef,
}: {
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}) {
  void _scrollContainerRef;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(2); // Default focus on TeachBetter AI or user scrubs freely
  const [scrubRatio, setScrubRatio] = useState(2 / (EXPERIENCE_ENTRIES.length - 1));
  const [isDragging, setIsDragging] = useState(false);

  const count = EXPERIENCE_ENTRIES.length;
  const activeEntry = EXPERIENCE_ENTRIES[activeIdx];

  const selectMilestone = (idx: number) => {
    const clamped = Math.max(0, Math.min(count - 1, idx));
    setActiveIdx(clamped);
    setScrubRatio(clamped / (count - 1));
  };

  useEffect(() => {
    if (!isDragging) return;

    const updateFromClientX = (clientX: number) => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      setScrubRatio(ratio);
      setActiveIdx(Math.round(ratio * (count - 1)));
    };

    const handleMove = (e: PointerEvent) => updateFromClientX(e.clientX);
    const handleUp = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
      setIsDragging(false);
      const el = trackRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const snapped = Math.round(ratio * (count - 1));
        setActiveIdx(snapped);
        setScrubRatio(snapped / (count - 1));
      }
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [isDragging, count]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050a14] text-[#f4f4f0]">
      {/* Subtle Radial Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(55% 45% at 75% 35%, rgba(56, 189, 248, 0.08) 0%, rgba(129, 140, 248, 0.04) 45%, rgba(5, 10, 20, 0) 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28 pb-24 pr-12 md:px-14 md:pr-16 lg:px-20">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              03 / The Telemetry Lab · Experience
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.96] font-bold tracking-[-0.03em] text-[#f4f4f0]">
              Scrubbable Hardware &amp; Systems Log
            </h1>
          </div>
          <p className="max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300 md:text-base">
            Drag the timeline thumb or select any milestone node to inspect
            architecture telemetry and schematic signal paths.
          </p>
        </div>

        {/* Tactile Horizontal Timeline Scrubber */}
        <div className="mb-12 rounded-2xl border border-white/[0.08] bg-[#070d1a]/80 p-6 backdrop-blur-xl md:p-8">
          <div className="mb-4 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
            <span>Timeline Scrubber · Drag or Click Node</span>
            <span className="text-[#38bdf8]">
              NODE {activeEntry.index} / 0{count}
            </span>
          </div>

          <div
            ref={trackRef}
            onPointerDown={(e) => {
              setIsDragging(true);
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(
                0,
                Math.min(1, (e.clientX - rect.left) / rect.width)
              );
              setScrubRatio(ratio);
              setActiveIdx(Math.round(ratio * (count - 1)));
            }}
            className="relative my-5 h-6 cursor-pointer select-none"
          >
            {/* Base Rail */}
            <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-white/[0.12]" />

            {/* Cyan -> Indigo Active Progress Bar */}
            <div
              style={{ width: `${scrubRatio * 100}%` }}
              className="absolute top-1/2 left-0 h-px -translate-y-1/2 bg-gradient-to-r from-[#38bdf8] to-[#818cf8] transition-[width] duration-150"
            />

            {/* Milestone Nodes */}
            {EXPERIENCE_ENTRIES.map((entry, idx) => {
              const leftPct = (idx / (count - 1)) * 100;
              const isActive = activeIdx === idx;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => selectMilestone(idx)}
                  style={{ left: `${leftPct}%` }}
                  aria-label={entry.nodeLabel}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-2"
                >
                  <span
                    className={`block h-2.5 w-2.5 rounded-full border transition-all duration-200 ${
                      isActive
                        ? "scale-110 border-[#38bdf8] bg-[#38bdf8]"
                        : "border-white/[0.3] bg-[#050a14] hover:border-[#818cf8]"
                    }`}
                  />
                </button>
              );
            })}

            {/* Draggable Hardware Thumb */}
            <div
              style={{ left: `${scrubRatio * 100}%` }}
              className="pointer-events-none absolute top-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#38bdf8] bg-[#050a14] shadow-[0_0_0_4px_rgba(56,189,248,0.12)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#f4f4f0]" />
            </div>
          </div>

          {/* Clickable Labels */}
          <div className="grid grid-cols-2 gap-2 pt-2 md:grid-cols-4">
            {EXPERIENCE_ENTRIES.map((entry, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => selectMilestone(idx)}
                  className={`rounded-lg border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                    isActive
                      ? "border-[#38bdf8]/45 bg-[#38bdf8]/[0.08] text-[#f4f4f0]"
                      : "border-white/[0.06] bg-white/[0.02] text-[#64748b] hover:border-white/[0.16] hover:text-[#94a3b8]"
                  }`}
                >
                  {entry.nodeLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Workspace: Left Role + Metrics / Right Live SVG Schematic */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeEntry.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 lg:grid-cols-12"
          >
            {/* Left Half: Role Details + Animated Numeric Counters */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#070d1a]/70 p-6 backdrop-blur-xl lg:col-span-6 md:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#38bdf8] uppercase">
                  <span>{activeEntry.index}</span>
                  <span>·</span>
                  <span>{activeEntry.period}</span>
                  <span className="rounded-full border border-white/[0.08] bg-[#050a14] px-2.5 py-0.5 text-[10px] text-slate-400">
                    {activeEntry.kind}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#f4f4f0] md:text-4xl">
                  {activeEntry.role}
                </h2>
                <p className="mt-2 font-mono text-xs tracking-[0.14em] text-[#818cf8]">
                  {activeEntry.organization} · {activeEntry.location}
                </p>

                <p className="mt-5 max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300 md:text-base">
                  {activeEntry.summary}
                </p>

                <ul className="mt-5 space-y-2.5 font-sans text-[15px] leading-[1.65] text-slate-300">
                  {activeEntry.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" />
                      <span className="max-w-[60ch]">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <div className="grid grid-cols-3 gap-6">
                  {activeEntry.metrics.map((m) => (
                    <div key={m.label}>
                      <AnimatedCounter value={m.value} suffix={m.suffix} />
                      <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {activeEntry.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-[#050a14] px-2.5 py-0.5 font-mono text-[10px] text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Half: Live Animated SVG Technical Schematic */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060b16] p-6 lg:col-span-6 md:p-8">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                <span>Live Signal Schematic</span>
                <span className="text-[#818cf8]">{activeEntry.nodeLabel}</span>
              </div>

              <div className="my-4 flex-1">
                <TelemetrySchematic schematic={activeEntry.schematic} />
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                <span>Status: Verified</span>
                <span className="text-[#38bdf8]">Signal Active</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
