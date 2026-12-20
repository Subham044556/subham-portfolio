"use client";

import { Printer } from "lucide-react";
import {
  EXPERIENCE_ENTRIES,
  PORTFOLIO_OWNER,
  PROJECT_ENTRIES,
} from "@/lib/data/portfolio";

const SKILL_GROUPS = [
  {
    label: "Full-Stack & WebGL",
    items: [
      "TypeScript",
      "Next.js",
      "React Three Fiber",
      "Node.js / Express",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "FFmpeg",
      "Tailwind CSS",
    ],
  },
  {
    label: "AI & Backend Systems",
    items: [
      "Python",
      "FastAPI",
      "WebSockets",
      "RAG Pipelines",
      "OpenAI API",
      "PyMuPDF",
      "JSON-Schema",
      "Grafana",
    ],
  },
  {
    label: "Industrial Design & Hardware",
    items: [
      "Parametric CAD",
      "Kinematic Modeling",
      "3D Laser Scanning",
      "Arduino Uno",
      "FSR & sEMG Sensing",
      "3D Printing",
      "CNC Routing",
      "Laser Cutting",
    ],
  },
];

export default function ResumeView() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-24 pb-24 pr-12 md:px-14 md:pr-16 lg:px-20">
      <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-12 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
            Curriculum Vitae
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.96] font-bold tracking-[-0.03em] text-[#f4f4f0]">
            {PORTFOLIO_OWNER.name}
          </h1>
          <p className="mt-3 font-mono text-xs tracking-[0.14em] text-slate-300">
            {PORTFOLIO_OWNER.degree} · {PORTFOLIO_OWNER.institution} (
            {PORTFOLIO_OWNER.batch}) · GitHub: {PORTFOLIO_OWNER.githubHandle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          data-cursor="PRINT"
          className="inline-flex items-center gap-2 self-start rounded-full border border-white/[0.12] bg-[#0d1221] px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#f4f4f0] uppercase transition-colors hover:border-white/[0.28] hover:bg-[#f4f4f0] hover:text-[#05070e] print:hidden"
        >
          <Printer className="h-3.5 w-3.5" strokeWidth={1.25} />
          <span>Print / Save PDF</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <section className="rounded-2xl border border-white/[0.08] bg-[#0b0f1c] p-6 md:p-8">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              Technical Matrix
            </h2>
            <div className="mt-5 space-y-5">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#818cf8] uppercase">
                    {group.label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#05070e] px-2.5 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-white/[0.08] bg-[#0b0f1c] p-6 md:p-8">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              Experience &amp; Education
            </h2>
            <div className="mt-5 divide-y divide-white/[0.08]">
              {EXPERIENCE_ENTRIES.map((entry) => (
                <div key={entry.id} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#f4f4f0]">
                      {entry.role} — {entry.organization}
                    </h3>
                    <span className="font-mono text-xs text-slate-400">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300">
                    {entry.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/[0.08] bg-[#0b0f1c] p-6 md:p-8">
            <h2 className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              Selected Systems
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {PROJECT_ENTRIES.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-white/[0.08] bg-[#05070e]/70 p-6"
                >
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#818cf8] uppercase">
                    {proj.domain}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-[#f4f4f0]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-[1.65] text-slate-300">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
