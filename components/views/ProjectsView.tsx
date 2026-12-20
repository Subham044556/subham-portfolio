"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, GripHorizontal, RotateCcw, X } from "lucide-react";
import { PROJECT_ENTRIES, type ProjectEntry } from "@/lib/data/portfolio";

type ViewMode = "workbench" | "grid";

const SAFE_TOP = 165;
const SAFE_BOTTOM = 48;
const SAFE_LEFT = 48;
const SAFE_RIGHT = 84;

const CARD_WIDTH = 336;
const CARD_HEIGHT = 220;
const CLUSTER_GAP = 24;
const SUBTLE_STAGGER_Y = [-5, 4, -3, 3, -4, 5];
const SUBTLE_ROLL_DEG = [-1.1, 0.8, -0.7, 1.0, -1.2, 0.9];

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  startAlpha: number;
  alpha: number;
  speed: number;
}

interface CardBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  rotX: number;
  rotY: number;
  baseRot: number;
  homeX: number;
  homeY: number;
  baseHomeX: number;
  baseHomeY: number;
  phase: number;
  width: number;
  height: number;
}

interface DragState {
  idx: number;
  offsetX: number;
  offsetY: number;
  lastX: number;
  lastY: number;
  lastT: number;
  vx: number;
  vy: number;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export default function ProjectsView() {
  const [mode, setMode] = useState<ViewMode>("workbench");
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );

  const tankRef = useRef<HTMLDivElement>(null);
  const rippleCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const bodiesRef = useRef<CardBody[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const dragRef = useRef<DragState | null>(null);
  const topZRef = useRef<number>(10);
  const tankSizeRef = useRef<{ width: number; height: number }>({
    width: 960,
    height: 680,
  });
  const pointerRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    inside: boolean;
    lastMoveT: number;
    lastRippleT: number;
  }>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    inside: false,
    lastMoveT: 0,
    lastRippleT: 0,
  });

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      if (window.innerWidth < 768) {
        setMode("grid");
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const spawnRipple = useCallback(
    (x: number, y: number, maxRadius = 150, startAlpha = 0.16, speed = 135) => {
      const list = ripplesRef.current;
      if (list.length >= 24) {
        list.shift();
      }
      list.push({
        x,
        y,
        radius: 6,
        maxRadius,
        startAlpha,
        alpha: startAlpha,
        speed,
      });
    },
    []
  );

  const computeHomePositions = useCallback((tankW: number, tankH: number) => {
    const clusterW = 3 * CARD_WIDTH + 2 * CLUSTER_GAP; // 1056px inside max-w-[1060px]
    const clusterH = 2 * CARD_HEIGHT + CLUSTER_GAP; // 464px

    const startX = Math.max(24, (tankW - clusterW) / 2);
    const startY = Math.max(195, (tankH - clusterH) / 2 + 36);

    return PROJECT_ENTRIES.map((_, idx) => {
      const el = cardRefs.current[idx];
      const w = el?.offsetWidth || CARD_WIDTH;
      const h = el?.offsetHeight || CARD_HEIGHT;

      const col = idx % 3;
      const row = Math.floor(idx / 3);

      const maxX = Math.max(24, tankW - w - 24);
      const maxY = Math.max(195, tankH - h - SAFE_BOTTOM);

      const staggerY = SUBTLE_STAGGER_Y[idx % SUBTLE_STAGGER_Y.length] ?? 0;
      const baseRot = SUBTLE_ROLL_DEG[idx % SUBTLE_ROLL_DEG.length] ?? 0;

      const homeX = clamp(startX + col * (w + CLUSTER_GAP), 24, maxX);
      const homeY = clamp(
        startY + row * (h + CLUSTER_GAP) + staggerY,
        195,
        maxY
      );

      return { homeX, homeY, width: w, height: h, baseRot };
    });
  }, []);

  // 60fps Fluid-Buoyancy Physics + Ripple Canvas Loop
  useEffect(() => {
    if (mode !== "workbench") return;

    const tank = tankRef.current;
    const canvas = rippleCanvasRef.current;
    if (!tank || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;

    const syncDimensions = (resetPositions: boolean) => {
      const rect = tank.getBoundingClientRect();
      const width = Math.max(rect.width, 320);
      const height = Math.max(rect.height, 640);
      tankSizeRef.current = { width, height };

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const homes = computeHomePositions(width, height);
      if (resetPositions || bodiesRef.current.length !== PROJECT_ENTRIES.length) {
        bodiesRef.current = homes.map((h, i) => ({
          x: h.homeX,
          y: h.homeY,
          vx: 0,
          vy: 0,
          rot: h.baseRot,
          rotX: 0,
          rotY: 0,
          baseRot: h.baseRot,
          homeX: h.homeX,
          homeY: h.homeY,
          baseHomeX: h.homeX,
          baseHomeY: h.homeY,
          phase: i * 1.15 + 0.4,
          width: h.width,
          height: h.height,
        }));
        bodiesRef.current.forEach((b, i) => {
          const el = cardRefs.current[i];
          if (el) {
            el.style.transform = `perspective(900px) translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${b.rot.toFixed(2)}deg) scale(1)`;
          }
        });
      } else {
        homes.forEach((h, i) => {
          const b = bodiesRef.current[i];
          if (!b) return;
          b.width = h.width;
          b.height = h.height;
          b.baseHomeX = h.homeX;
          b.baseHomeY = h.homeY;
          b.homeX = clamp(
            b.homeX,
            SAFE_LEFT,
            Math.max(SAFE_LEFT, width - h.width - SAFE_RIGHT)
          );
          b.homeY = clamp(
            b.homeY,
            SAFE_TOP,
            Math.max(SAFE_TOP, height - h.height - SAFE_BOTTOM)
          );
        });
      }
    };

    syncDimensions(bodiesRef.current.length === 0);

    const resizeObserver = new ResizeObserver(() => {
      syncDimensions(false);
    });
    resizeObserver.observe(tank);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const dtScale = dt * 60;
      const t = now / 1000;

      const { width: tankW, height: tankH } = tankSizeRef.current;
      const bodies = bodiesRef.current;
      const ptr = pointerRef.current;
      const draggedIdx = dragRef.current?.idx ?? -1;

      // Decay pointer velocity smoothly when cursor stops
      ptr.vx *= Math.pow(0.86, dtScale);
      ptr.vy *= Math.pow(0.86, dtScale);

      // 1. Update Ripple Canvas
      ctx.clearRect(0, 0, tankW, tankH);
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += r.speed * dt;
        const progress = r.radius / r.maxRadius;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        r.alpha = r.startAlpha * (1 - progress);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 2. Pairwise Card-to-Card Soft Repulsion
      const accX = new Float32Array(bodies.length);
      const accY = new Float32Array(bodies.length);

      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = a.x + a.width * 0.5 - (b.x + b.width * 0.5);
          const dy = a.y + a.height * 0.5 - (b.y + b.height * 0.5);

          const minDistX = (a.width + b.width) * 0.48;
          const minDistY = (a.height + b.height) * 0.5;
          const ux = dx / minDistX;
          const uy = dy / minDistY;
          const uDist = Math.hypot(ux, uy);

          if (uDist < 1) {
            const strength = (1 - uDist) * 0.95 * dtScale;
            const nx = uDist > 0.001 ? ux / uDist : 0;
            const ny = uDist > 0.001 ? uy / uDist : -1;

            if (draggedIdx === i) {
              accX[j] -= nx * strength * 1.8;
              accY[j] -= ny * strength * 1.8;
            } else if (draggedIdx === j) {
              accX[i] += nx * strength * 1.8;
              accY[i] += ny * strength * 1.8;
            } else {
              accX[i] += nx * strength;
              accY[i] += ny * strength;
              accX[j] -= nx * strength;
              accY[j] -= ny * strength;
            }
          }
        }
      }

      // 3. Buoyancy, Cursor Wake, Viscous Damping & Bounds
      for (let i = 0; i < bodies.length; i++) {
        const c = bodies[i];
        const el = cardRefs.current[i];
        if (!el) continue;

        const isDragged = draggedIdx === i;

        if (isDragged) {
          c.rot += (0 - c.rot) * Math.min(1, dt * 12);
          c.rotX += (0 - c.rotX) * Math.min(1, dt * 12);
          c.rotY += (0 - c.rotY) * Math.min(1, dt * 12);
          el.style.transform = `perspective(900px) translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.rot.toFixed(2)}deg) scale(1.03)`;
          continue;
        }

        // Ambient floating unique to each card's phase
        const bobX = Math.sin(t * 0.72 + c.phase) * 4;
        const bobY = Math.sin(t * 1.05 + c.phase * 1.37) * 6;
        const targetRoll = c.baseRot + Math.sin(t * 0.85 + c.phase * 0.9) * 1.4;

        // Soft tether back toward resting anchor
        let ax = accX[i] + (c.homeX + bobX - c.x) * 0.018 * dtScale;
        let ay = accY[i] + (c.homeY + bobY - c.y) * 0.018 * dtScale;

        // Cursor wake / fluid current within 240px
        let targetRotX = 0;
        let targetRotY = 0;

        if (ptr.inside) {
          const cx = c.x + c.width * 0.5;
          const cy = c.y + c.height * 0.5;
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 240) {
            const falloff = 1 - dist / 240;
            const nx = dist > 1 ? dx / dist : 0;
            const ny = dist > 1 ? dy / dist : -1;

            const radialPush = falloff * falloff * 0.85 * dtScale;
            ax += nx * radialPush + ptr.vx * falloff * 0.055 * dtScale;
            ay += ny * radialPush + ptr.vy * falloff * 0.055 * dtScale;

            targetRotY = clamp((dx / 240) * 4 * falloff, -4, 4);
            targetRotX = clamp((-dy / 240) * 4 * falloff, -4, 4);
          }
        }

        // Viscous damping
        const damping = Math.pow(0.92, dtScale);
        c.vx = (c.vx + ax) * damping;
        c.vy = (c.vy + ay) * damping;
        c.x += c.vx * dtScale;
        c.y += c.vy * dtScale;

        // Soft cushioned bounds inside viewport safe-zone
        const minX = SAFE_LEFT;
        const maxX = Math.max(minX, tankW - c.width - SAFE_RIGHT);
        const minY = SAFE_TOP;
        const maxY = Math.max(minY, tankH - c.height - SAFE_BOTTOM);

        if (c.x < minX) {
          c.x = minX;
          c.vx = Math.abs(c.vx) * 0.45;
        } else if (c.x > maxX) {
          c.x = maxX;
          c.vx = -Math.abs(c.vx) * 0.45;
        }

        if (c.y < minY) {
          c.y = minY;
          c.vy = Math.abs(c.vy) * 0.45;
        } else if (c.y > maxY) {
          c.y = maxY;
          c.vy = -Math.abs(c.vy) * 0.45;
        }

        c.rot += (targetRoll - c.rot) * Math.min(1, dt * 6);
        c.rotX += (targetRotX - c.rotX) * Math.min(1, dt * 7);
        c.rotY += (targetRotY - c.rotY) * Math.min(1, dt * 7);

        el.style.transform = `perspective(900px) translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.rot.toFixed(2)}deg) rotateX(${c.rotX.toFixed(2)}deg) rotateY(${c.rotY.toFixed(2)}deg) scale(1)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [mode, computeHomePositions]);

  const handleTankPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const tank = tankRef.current;
    if (!tank) return;
    const rect = tank.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = e.timeStamp;

    const ptr = pointerRef.current;
    const dt = Math.max(8, now - (ptr.lastMoveT || now));
    const dx = ptr.inside ? x - ptr.x : 0;
    const dy = ptr.inside ? y - ptr.y : 0;

    ptr.vx = clamp((dx / dt) * 16, -24, 24);
    ptr.vy = clamp((dy / dt) * 16, -24, 24);
    ptr.x = x;
    ptr.y = y;
    ptr.inside = true;
    ptr.lastMoveT = now;

    const speed = Math.hypot(dx, dy);
    if (speed > 2.5 && now - ptr.lastRippleT > 60) {
      ptr.lastRippleT = now;
      spawnRipple(x, y, 130 + Math.min(speed * 2, 70), 0.16, 130);
    }

    // Handle active card drag
    const drag = dragRef.current;
    if (drag) {
      const b = bodiesRef.current[drag.idx];
      if (!b) return;
      const { width: tankW, height: tankH } = tankSizeRef.current;
      const nextX = clamp(
        x - drag.offsetX,
        SAFE_LEFT,
        Math.max(SAFE_LEFT, tankW - b.width - SAFE_RIGHT)
      );
      const nextY = clamp(
        y - drag.offsetY,
        SAFE_TOP,
        Math.max(SAFE_TOP, tankH - b.height - SAFE_BOTTOM)
      );

      const dragDt = Math.max(8, now - drag.lastT);
      drag.vx = clamp(((nextX - drag.lastX) / dragDt) * 14, -18, 18);
      drag.vy = clamp(((nextY - drag.lastY) / dragDt) * 14, -18, 18);
      drag.lastX = nextX;
      drag.lastY = nextY;
      drag.lastT = now;

      b.x = nextX;
      b.y = nextY;
    }
  };

  const handleTankPointerLeave = () => {
    pointerRef.current.inside = false;
  };

  const handleCardPointerDown = (
    idx: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("button, a")) return;

    const tank = tankRef.current;
    const cardEl = cardRefs.current[idx];
    const body = bodiesRef.current[idx];
    if (!tank || !cardEl || !body) return;

    cardEl.setPointerCapture(e.pointerId);
    const tankRect = tank.getBoundingClientRect();
    const px = e.clientX - tankRect.left;
    const py = e.clientY - tankRect.top;

    topZRef.current += 1;
    cardEl.style.zIndex = String(topZRef.current);
    cardEl.style.borderColor = "rgba(255, 255, 255, 0.2)";

    dragRef.current = {
      idx,
      offsetX: px - body.x,
      offsetY: py - body.y,
      lastX: body.x,
      lastY: body.y,
      lastT: e.timeStamp,
      vx: 0,
      vy: 0,
    };

    spawnRipple(body.x + body.width * 0.5, body.y + body.height * 0.5, 175, 0.16, 150);
  };

  const handleCardPointerUp = (
    idx: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const drag = dragRef.current;
    if (!drag || drag.idx !== idx) return;

    const cardEl = cardRefs.current[idx];
    const body = bodiesRef.current[idx];
    if (cardEl) {
      if (cardEl.hasPointerCapture(e.pointerId)) {
        cardEl.releasePointerCapture(e.pointerId);
      }
      cardEl.style.borderColor = "";
    }

    if (body) {
      const { width: tankW, height: tankH } = tankSizeRef.current;
      body.homeX = clamp(
        body.x,
        SAFE_LEFT,
        Math.max(SAFE_LEFT, tankW - body.width - SAFE_RIGHT)
      );
      body.homeY = clamp(
        body.y,
        SAFE_TOP,
        Math.max(SAFE_TOP, tankH - body.height - SAFE_BOTTOM)
      );
      body.vx = drag.vx;
      body.vy = drag.vy;
      spawnRipple(body.x + body.width * 0.5, body.y + body.height * 0.5, 190, 0.16, 155);
    }

    dragRef.current = null;
  };

  const handleResetLayout = () => {
    const { width, height } = tankSizeRef.current;
    const homes = computeHomePositions(width, height);

    bodiesRef.current.forEach((b, i) => {
      const h = homes[i];
      if (!h) return;
      b.homeX = h.homeX;
      b.homeY = h.homeY;
      b.baseHomeX = h.homeX;
      b.baseHomeY = h.homeY;
      b.vx *= 0.25;
      b.vy *= 0.25;
    });

    spawnRipple(width * 0.5, height * 0.5, 320, 0.16, 190);
  };

  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    for (let i = 0; i < gridCardRefs.current.length; i++) {
      const card = gridCardRefs.current[i];
      if (!card) continue;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    }
  };

  return (
    <div
      className={`relative w-full bg-[#0a0710] text-[#f4f4f0] ${
        mode === "workbench"
          ? "h-screen overflow-hidden"
          : "min-h-screen overflow-x-clip"
      }`}
      style={{
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Compact Floating Top Header aligned to max-w-[1060px] cluster */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 px-6 pt-20">
        <div className="mx-auto flex max-w-[1060px] flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase">
              04 / THE WORKBENCH · PROJECTS
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(1.7rem,2.7vw,2.35rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[#f4f4f0]">
              Hardware &amp; Software Spec Sheets
            </h1>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-3">
            {mode === "workbench" && (
              <button
                type="button"
                onClick={handleResetLayout}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d0a16]/85 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] uppercase backdrop-blur-md transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.25} />
                <span>Reset Layout</span>
              </button>
            )}

            <div className="inline-flex rounded-full border border-white/[0.08] bg-[#0d0a16]/85 p-1 backdrop-blur-md">
              {(["workbench", "grid"] as const).map((m) => {
                const active = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? "text-[#0a0710]"
                        : "text-[#94a3b8] hover:text-[#f4f4f0]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-mode-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#f4f4f0]"
                      />
                    )}
                    <span className="relative z-10">
                      {m === "workbench" ? "Workbench" : "Grid"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Mode 1: Full-Viewport Dark-Fluid Tank */}
      {mode === "workbench" ? (
        <div
          ref={tankRef}
          onPointerMove={handleTankPointerMove}
          onPointerLeave={handleTankPointerLeave}
          className="relative h-screen w-full overflow-hidden select-none"
        >
          {/* Expanding Ripple Canvas */}
          <canvas
            ref={rippleCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-[0.22em] text-slate-400/80 uppercase">
            FLUID TANK · DRAG OR SWEEP TO DISTURB
          </div>

          {PROJECT_ENTRIES.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onPointerDown={(e) => handleCardPointerDown(idx, e)}
              onPointerUp={(e) => handleCardPointerUp(idx, e)}
              onPointerCancel={(e) => handleCardPointerUp(idx, e)}
              style={{ touchAction: "none" }}
              className="absolute top-0 left-0 flex h-[220px] w-[336px] cursor-grab flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0a16]/85 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-[border-color] duration-200 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent hover:border-white/[0.18] active:cursor-grabbing"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                  <span>
                    {project.index} / {project.domain}
                  </span>
                  <GripHorizontal
                    className="h-3.5 w-3.5 text-slate-400/75"
                    strokeWidth={1.25}
                  />
                </div>

                <h2 className="mt-2 line-clamp-1 font-display text-[20px] leading-[1.15] font-bold tracking-[-0.03em] text-[#f4f4f0]">
                  {project.title}
                </h2>

                <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-[1.5] text-slate-300/90">
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[9.5px] text-slate-300/85"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[9.5px] text-slate-400">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5">
                  <span className="font-mono text-[9.5px] tracking-[0.16em] text-slate-400/80 uppercase">
                    Spec Sheet
                  </span>
                  <button
                    type="button"
                    data-cursor="OPEN"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.05] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#f4f4f0] uppercase transition-colors hover:border-white/[0.28] hover:bg-[#f4f4f0] hover:text-[#0a0710]"
                  >
                    <span>Inspect</span>
                    <span>↗</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Mode 2: Compact 3-Column Spotlight-Border Bento Grid */
        <div className="mx-auto max-w-[1060px] px-6 pt-44 pb-24">
          <div
            onMouseMove={handleGridMouseMove}
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {PROJECT_ENTRIES.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                ref={(el) => {
                  gridCardRefs.current[idx] = el;
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl p-[1px]"
                style={{
                  background:
                    "radial-gradient(300px circle at var(--spot-x, -999px) var(--spot-y, -999px), rgba(167, 139, 250, 0.5), rgba(255, 255, 255, 0.08) 55%)",
                }}
              >
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0d0a16]/90 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                      <span>
                        {project.index} / {project.domain}
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-display text-2xl leading-[1.08] font-bold tracking-[-0.03em] text-[#f4f4f0]">
                      {project.title}
                    </h2>

                    <p className="mt-2.5 max-w-[60ch] font-sans text-sm leading-[1.6] text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-300/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                      Subham044556
                    </span>
                    <button
                      type="button"
                      data-cursor="OPEN"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.05] px-3.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#f4f4f0] uppercase transition-colors hover:border-white/[0.28] hover:bg-[#f4f4f0] hover:text-[#0a0710]"
                    >
                      <span>Inspect</span>
                      <span>↗</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Right-Side Dark-Glass Spec Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex justify-end bg-[#05030a]/75 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-white/[0.1] bg-[#0f0a18]/95 p-7 text-[#f4f4f0] backdrop-blur-2xl md:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <p className="font-mono text-[11px] tracking-[0.22em] text-[#a78bfa] uppercase">
                    {selectedProject.index} / {selectedProject.domain}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close spec drawer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#161024] text-[#94a3b8] transition-colors hover:border-white/[0.25] hover:text-[#f4f4f0]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.25} />
                  </button>
                </div>

                <h2 className="mt-6 font-display text-3xl leading-[0.98] font-bold tracking-[-0.03em] text-[#f4f4f0] md:text-4xl">
                  {selectedProject.title}
                </h2>

                <div className="mt-7 space-y-6 font-sans text-[15px] leading-[1.65] text-slate-300">
                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.22em] text-[#f4f4f0] uppercase">
                      Overview
                    </h3>
                    <p className="mt-2 max-w-[60ch]">{selectedProject.summary}</p>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.22em] text-[#f4f4f0] uppercase">
                      Architecture Notes
                    </h3>
                    <p className="mt-2 max-w-[60ch]">{selectedProject.architecture}</p>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#f4f4f0] uppercase">
                      Specifications
                    </h3>
                    <ul className="mt-2.5 space-y-2.5">
                      {selectedProject.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#a78bfa]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#f4f4f0] uppercase">
                      Stack
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/[0.08] bg-[#0a0710] px-3 py-1 font-mono text-[11px] text-[#94a3b8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-white/[0.08] pt-6">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex w-full items-center justify-between rounded-xl border border-white/[0.12] bg-[#161024] px-5 py-3.5 font-mono text-xs tracking-[0.16em] text-[#f4f4f0] uppercase transition-colors hover:border-white/[0.28] hover:bg-[#f4f4f0] hover:text-[#0a0710]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Code2 className="h-4 w-4" strokeWidth={1.25} />
                    <span>GitHub · Subham044556</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
