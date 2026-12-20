"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/lib/data/portfolio";

const MARQUEE_TEXT = "LET'S BUILD SOMETHING REAL — OPEN FOR 2027 ROLES — ";

export default function ContactView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const pointerNormRef = useRef({ x: 0.5, y: 0.5, active: 0 });

  const [istTime, setIstTime] = useState("--:--:-- IST");
  const [copied, setCopied] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  // Magnetic pull-to-copy email pill springs
  const pillRef = useRef<HTMLButtonElement>(null);
  const rawPullX = useMotionValue(0);
  const rawPullY = useMotionValue(0);
  const pullX = useSpring(rawPullX, { stiffness: 260, damping: 20, mass: 0.4 });
  const pullY = useSpring(rawPullY, { stiffness: 260, damping: 20, mass: 0.4 });

  // Live IST Clock
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: PORTFOLIO_OWNER.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };

    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Interactive Canvas Sine-Wave Mesh + Cursor-Reactive Kinetic Marquee
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let phase = 0;
    let marqueeOffset = 0;
    let smoothedAmp = 0;
    let smoothedVelocity = -0.55;
    let lastTime = performance.now();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const lines = 7;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const p = pointerNormRef.current;
      p.active = Math.max(0, p.active - dt * 0.45);

      const targetAmp = 14 + p.active * 34;
      smoothedAmp += (targetAmp - smoothedAmp) * Math.min(1, dt * 5);
      phase += dt * (1.2 + p.active * 1.4);

      ctx.clearRect(0, 0, width, height);

      const baseY = height * 0.56;
      const pointerPxX = p.x * width;
      const pointerPxY = p.y * height;

      for (let l = 0; l < lines; l++) {
        const lineRatio = l / (lines - 1);
        const yOffset = (lineRatio - 0.5) * 140;
        const freqBase = 0.0045 + l * 0.0007;

        ctx.beginPath();
        ctx.strokeStyle =
          l === 3
            ? "rgba(52, 211, 153, 0.24)"
            : `rgba(148, 163, 184, ${0.055 + lineRatio * 0.045})`;
        ctx.lineWidth = l === 3 ? 1.25 : 1;

        for (let x = 0; x <= width; x += 18) {
          const distX = (x - pointerPxX) / Math.max(width * 0.22, 160);
          const proximity = Math.exp(-(distX * distX));
          const freqBend = freqBase * (1 + proximity * p.active * 0.9);
          const verticalBend =
            (pointerPxY - baseY) * 0.08 * proximity * p.active;
          const wave =
            Math.sin(x * freqBend + phase + l * 0.55) *
            smoothedAmp *
            (0.45 + 0.85 * proximity);

          const y = baseY + yOffset + wave + verticalBend;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Cursor-reactive kinetic marquee
      const track = marqueeTrackRef.current;
      if (track) {
        const centeredX = (p.x - 0.5) * 2; // -1 (left) to +1 (right)
        const targetVel = Math.abs(centeredX) < 0.08 ? -0.55 : centeredX * 2.4;
        smoothedVelocity += (targetVel - smoothedVelocity) * Math.min(1, dt * 4);
        marqueeOffset += smoothedVelocity * dt * 70;

        const halfWidth = track.scrollWidth / 2 || 1200;
        if (marqueeOffset <= -halfWidth) marqueeOffset += halfWidth;
        if (marqueeOffset >= 0) marqueeOffset -= halfWidth;

        track.style.transform = `translate3d(${marqueeOffset}px, 0, 0)`;
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    pointerNormRef.current.x = e.clientX / Math.max(window.innerWidth, 1);
    pointerNormRef.current.y = e.clientY / Math.max(window.innerHeight, 1);
    pointerNormRef.current.active = 1;
  };

  const handlePillMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = pillRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawPullX.set(dx * 0.28);
    rawPullY.set(dy * 0.28);
  };

  const handlePillMouseLeave = () => {
    rawPullX.set(0);
    rawPullY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      setRippleKey((k) => k + 1);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div
      onMouseMove={handlePageMouseMove}
      className="relative min-h-screen overflow-x-clip bg-[#040508] text-[#f4f4f0]"
    >
      {/* Interactive Canvas Sine-Wave Mesh */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* Cursor-Reactive Kinetic Marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 overflow-hidden border-b border-white/[0.06] pt-24 pb-5 select-none"
      >
        <div
          ref={marqueeTrackRef}
          className="flex whitespace-nowrap will-change-transform"
        >
          <span className="font-marquee text-6xl leading-[0.95] font-bold tracking-[-0.02em] text-white/[0.06] md:text-8xl">
            {MARQUEE_TEXT}
            {MARQUEE_TEXT}
          </span>
          <span className="font-marquee text-6xl leading-[0.95] font-bold tracking-[-0.02em] text-white/[0.06] md:text-8xl">
            {MARQUEE_TEXT}
            {MARQUEE_TEXT}
          </span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-24 pr-12 md:px-14 md:pr-16 lg:px-20">
        {/* Header + Magnetic Pull-to-Copy Email Pill */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              05 / The Signal · Contact
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.96] font-bold tracking-[-0.03em] text-[#f4f4f0]">
              Initiate Direct Signal
            </h1>
          </div>

          {/* Magnetic Pull-to-Copy Email Pill */}
          <div className="relative inline-flex self-start lg:self-end">
            <motion.button
              ref={pillRef}
              type="button"
              data-cursor="COPY"
              style={{ x: pullX, y: pullY }}
              onMouseMove={handlePillMouseMove}
              onMouseLeave={handlePillMouseLeave}
              onClick={handleCopyEmail}
              className="relative inline-flex items-center gap-4 rounded-full border border-white/[0.14] bg-[#090d14]/85 px-6 py-4 backdrop-blur-xl transition-colors hover:border-[#34d399]/60"
            >
              {/* Expanding Emerald Ring Ripple */}
              <AnimatePresence>
                {rippleKey > 0 && (
                  <motion.span
                    key={rippleKey}
                    initial={{ scale: 0.95, opacity: 0.7 }}
                    animate={{ scale: 1.45, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#34d399]"
                  />
                )}
              </AnimatePresence>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-[#040508]">
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#34d399]" strokeWidth={1.5} />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#94a3b8]" strokeWidth={1.25} />
                )}
              </span>

              <div className="text-left">
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#34d399] uppercase">
                  {copied ? "COPIED TO CLIPBOARD" : "CLICK TO COPY EMAIL"}
                </span>
                <span className="mt-0.5 block font-mono text-xs text-[#f4f4f0] md:text-sm">
                  {PORTFOLIO_OWNER.email}
                </span>
              </div>
            </motion.button>
          </div>
        </div>

        {/* Live Status Bar */}
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#090d14]/70 p-6 backdrop-blur-xl md:flex-row md:items-center md:px-8">
          <div className="flex items-center gap-3 font-mono text-xs text-[#f4f4f0]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34d399] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34d399]" />
            </span>
            <span>{PORTFOLIO_OWNER.status}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
            <span>{PORTFOLIO_OWNER.location}</span>
            <span className="text-slate-500">·</span>
            <span className="tabular-nums text-[#34d399]">{istTime}</span>
          </div>
        </div>

        {/* Links + Minimal Dark-Glass Contact Form */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090d14]/75 p-6 backdrop-blur-xl transition-colors hover:border-white/[0.22]"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                  GitHub
                </p>
                <p className="mt-1 font-mono text-xs text-[#f4f4f0]">
                  github.com/{PORTFOLIO_OWNER.githubHandle}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f4f4f0]"
                strokeWidth={1.25}
              />
            </a>

            <a
              href={PORTFOLIO_OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090d14]/75 p-6 backdrop-blur-xl transition-colors hover:border-white/[0.22]"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                  LinkedIn
                </p>
                <p className="mt-1 font-sans text-sm text-[#f4f4f0]">Subham Biswas</p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f4f4f0]"
                strokeWidth={1.25}
              />
            </a>

            <Link
              href="/resume"
              data-cursor="OPEN"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090d14]/75 p-6 backdrop-blur-xl transition-colors hover:border-white/[0.22]"
            >
              <div>
                <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
                  Technical CV
                </p>
                <p className="mt-1 font-sans text-sm text-[#f4f4f0]">
                  View / Download Resume
                </p>
              </div>
              <FileText
                className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#34d399]"
                strokeWidth={1.25}
              />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-white/[0.08] bg-[#090d14]/75 p-6 backdrop-blur-xl md:p-8">
              {sent ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#34d399]/35 bg-[#34d399]/10 text-[#34d399]">
                    <Check className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#f4f4f0]">
                    Signal logged, {name}.
                  </h2>
                  <p className="max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300">
                    Message queued for review. Replies go to{" "}
                    <span className="font-mono text-[#f4f4f0]">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-2 rounded-full border border-white/[0.14] bg-[#040508] px-5 py-2 font-mono text-[11px] tracking-[0.16em] text-[#f4f4f0] uppercase transition-colors hover:border-white/[0.28]"
                  >
                    New Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="signal-name"
                        className="block font-mono text-[11px] tracking-[0.16em] text-[#64748b] uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="signal-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#040508]/90 px-4 py-3 text-sm text-[#f4f4f0] placeholder-[#64748b] outline-none transition-colors focus:border-[#34d399]/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="signal-email"
                        className="block font-mono text-[11px] tracking-[0.16em] text-[#64748b] uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="signal-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ada@analytical.org"
                        className="mt-2 w-full rounded-xl border border-white/[0.08] bg-[#040508]/90 px-4 py-3 text-sm text-[#f4f4f0] placeholder-[#64748b] outline-none transition-colors focus:border-[#34d399]/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signal-message"
                      className="block font-mono text-[11px] tracking-[0.16em] text-[#64748b] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="signal-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Role scope, engineering collaboration, or hardware R&D..."
                      className="mt-2 w-full resize-none rounded-xl border border-white/[0.08] bg-[#040508]/90 px-4 py-3 text-sm text-[#f4f4f0] placeholder-[#64748b] outline-none transition-colors focus:border-[#34d399]/60"
                    />
                  </div>

                  <button
                    type="submit"
                    data-cursor="SEND"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#f4f4f0] px-7 py-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#040508] uppercase transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.25} />
                    <span>Transmit Signal</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
