"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Command } from "lucide-react";
import Navbar from "@/components/navbar/Navbar";
import HeroScene from "./HeroScene";
import HeroContent from "./HeroContent";
import WorkView from "@/components/views/WorkView";
import ExperienceView from "@/components/views/ExperienceView";
import ProjectsView from "@/components/views/ProjectsView";
import ContactView from "@/components/views/ContactView";

const STATES = [
  { id: 0, code: "00", label: "Hero" },
  { id: 1, code: "01", label: "Index" },
  { id: 2, code: "02", label: "Work" },
  { id: 3, code: "03", label: "Experience" },
  { id: 4, code: "04", label: "Projects" },
  { id: 5, code: "05", label: "Contact" },
] as const;

const TRANSITION_COOLDOWN_MS = 820;
const EDGE_DWELL_MS = 180;

const WIPE_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const pageVariants = {
  initial: (dir: 1 | -1) =>
    dir === 1
      ? {
          clipPath: "inset(100% 0% 0% 0%)",
          y: "0%",
          scale: 1,
          opacity: 1,
          filter: "brightness(1)",
          zIndex: 20,
        }
      : {
          scale: 0.94,
          y: "-4%",
          opacity: 0.3,
          filter: "brightness(0.45)",
          clipPath: "inset(0% 0% 0% 0%)",
          zIndex: 10,
        },
  animate: (dir: 1 | -1) => ({
    clipPath: "inset(0% 0% 0% 0%)",
    y: "0%",
    scale: 1,
    opacity: 1,
    filter: "brightness(1)",
    zIndex: dir === 1 ? 20 : 10,
    transition: {
      duration: 0.8,
      ease: WIPE_EASE,
    },
  }),
  exit: (dir: 1 | -1) =>
    dir === 1
      ? {
          scale: 0.94,
          y: "-4%",
          opacity: 0.3,
          filter: "brightness(0.45)",
          clipPath: "inset(0% 0% 0% 0%)",
          zIndex: 10,
          transition: {
            duration: 0.8,
            ease: WIPE_EASE,
          },
        }
      : {
          clipPath: "inset(100% 0% 0% 0%)",
          y: "0%",
          scale: 1,
          opacity: 1,
          filter: "brightness(1)",
          zIndex: 20,
          transition: {
            duration: 0.75,
            ease: WIPE_EASE,
          },
        },
};

function parseInitialState(searchParams: URLSearchParams): number {
  const raw = searchParams.get("state");
  if (raw !== null) {
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 5) {
      return parsed;
    }
  }
  return 0;
}

export default function Hero() {
  const searchParams = useSearchParams();
  const [activeState, setActiveState] = useState<number>(() =>
    parseInitialState(searchParams)
  );
  const [direction, setDirection] = useState<1 | -1>(1);

  const activeStateRef = useRef(activeState);
  const isTransitioningRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pageScrollRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const edgeArrivedAtRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);
  const touchAtTopRef = useRef(false);
  const touchAtBottomRef = useRef(false);

  const getActiveScrollEl = useCallback(() => {
    return pageScrollRefs.current[activeStateRef.current] ?? null;
  }, []);

  useEffect(() => {
    activeStateRef.current = activeState;
    edgeArrivedAtRef.current = performance.now();
    const el = pageScrollRefs.current[activeState];
    if (el) {
      el.scrollTop = 0;
    }
  }, [activeState]);

  const goToState = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(5, next));
    if (clamped === activeStateRef.current || isTransitioningRef.current) {
      return;
    }

    const nextDirection: 1 | -1 = clamped > activeStateRef.current ? 1 : -1;
    isTransitioningRef.current = true;
    activeStateRef.current = clamped;
    setDirection(nextDirection);
    setActiveState(clamped);

    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isTransitioningRef.current = false;
    }, TRANSITION_COOLDOWN_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleNavigate = (event: Event) => {
      const custom = event as CustomEvent<{ state?: number }>;
      if (typeof custom.detail?.state === "number") {
        isTransitioningRef.current = false;
        goToState(custom.detail.state);
      }
    };

    window.addEventListener("portfolio-navigate", handleNavigate);
    return () => {
      window.removeEventListener("portfolio-navigate", handleNavigate);
    };
  }, [goToState]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (isTransitioningRef.current) return;
      const state = activeStateRef.current;

      if (state === 0 || state === 1) {
        if (event.deltaY > 30) {
          goToState(state + 1);
        } else if (event.deltaY < -30 && state === 1) {
          goToState(0);
        }
        return;
      }

      const el = getActiveScrollEl();
      if (!el) return;

      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
      const dwelled = performance.now() - edgeArrivedAtRef.current > EDGE_DWELL_MS;

      if (atBottom && event.deltaY > 35 && dwelled && state < 5) {
        goToState(state + 1);
      } else if (atTop && event.deltaY < -35 && dwelled) {
        goToState(state - 1);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }

      if (isTransitioningRef.current) return;
      const state = activeStateRef.current;

      if (event.key === "ArrowDown") {
        if (state < 2) {
          event.preventDefault();
          goToState(state + 1);
        } else {
          const el = getActiveScrollEl();
          if (el && el.scrollTop + el.clientHeight >= el.scrollHeight - 4 && state < 5) {
            event.preventDefault();
            goToState(state + 1);
          }
        }
      } else if (event.key === "ArrowUp") {
        if (state === 1) {
          event.preventDefault();
          goToState(0);
        } else if (state >= 2) {
          const el = getActiveScrollEl();
          if (el && el.scrollTop <= 2) {
            event.preventDefault();
            goToState(state - 1);
          }
        }
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
      const el = getActiveScrollEl();
      if (el) {
        touchAtTopRef.current = el.scrollTop <= 2;
        touchAtBottomRef.current =
          el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
      } else {
        touchAtTopRef.current = true;
        touchAtBottomRef.current = true;
      }
    };

    const handleTouchEnd = (event: TouchEvent) => {
      if (touchStartYRef.current === null || isTransitioningRef.current) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      const state = activeStateRef.current;
      if (diff > 50) {
        if ((state < 2 || touchAtBottomRef.current) && state < 5) {
          goToState(state + 1);
        }
      } else if (diff < -50) {
        if ((state === 1 || (state >= 2 && touchAtTopRef.current)) && state > 0) {
          goToState(state - 1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goToState, getActiveScrollEl]);

  const handleContainerScroll = (stateId: number) => {
    if (stateId !== activeStateRef.current) return;
    const el = pageScrollRefs.current[stateId];
    if (!el) return;
    const atTop = el.scrollTop <= 2;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
    if (atTop || atBottom) {
      edgeArrivedAtRef.current = performance.now();
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#05070e]">
      <Navbar
        visibleState={activeState === 0}
        onSelectState={goToState}
      />

      <HeroScene
        activeState={activeState}
        onExplode={() => goToState(1)}
        onSelectState={goToState}
      />

      <HeroContent
        activeState={activeState}
        onExplore={() => goToState(1)}
        onReset={() => goToState(0)}
      />

      {/* Top HUD Bar on States 2–5 */}
      {activeState >= 2 && (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between px-6 md:px-10">
          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              data-cursor="INDEX"
              onClick={() => goToState(1)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0d1221]/70 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase backdrop-blur-xl transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={1.25}
              />
              <span>Index</span>
            </button>

            <button
              type="button"
              data-cursor="CMD"
              onClick={() =>
                window.dispatchEvent(new Event("open-command-palette"))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d1221]/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] uppercase backdrop-blur-xl transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
            >
              <Command className="h-3 w-3" strokeWidth={1.25} />
              <span>K</span>
            </button>
          </div>

          <button
            type="button"
            data-cursor="HERO"
            onClick={() => goToState(0)}
            className="pointer-events-auto font-mono text-xs font-medium tracking-[0.2em] text-[#f4f4f0] uppercase transition-opacity hover:opacity-70"
          >
            SUBHAM BISWAS
          </button>
        </header>
      )}

      {/* Directional Depth-Stack + Architectural Clip-Path Wipe (States 2–5) */}
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
        <AnimatePresence initial={false} custom={direction}>
          {activeState >= 2 && (
            <motion.div
              key={`state-page-${activeState}`}
              custom={direction}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="pointer-events-auto absolute inset-0 h-screen w-full overflow-hidden border-t border-white/15 bg-[#05070e] will-change-[transform,clip-path,opacity]"
            >
              {/* Sweeping leading-edge seam for clip-path transitions */}
              <motion.div
                aria-hidden="true"
                initial={{ top: direction > 0 ? "100%" : "0%", opacity: 0.9 }}
                animate={{ top: "0%", opacity: 0 }}
                exit={
                  direction < 0
                    ? {
                        top: "100%",
                        opacity: 0.9,
                        transition: { duration: 0.75, ease: WIPE_EASE },
                      }
                    : { opacity: 0 }
                }
                transition={{ duration: 0.8, ease: WIPE_EASE }}
                className="pointer-events-none absolute inset-x-0 z-50 border-t border-white/15"
              />

              <div
                ref={(el) => {
                  pageScrollRefs.current[activeState] = el;
                }}
                onScroll={() => handleContainerScroll(activeState)}
                className="h-screen overflow-y-auto scroll-smooth"
              >
                <motion.div
                  initial={{ y: direction > 0 ? 40 : -24, opacity: 0.6 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  {activeState === 2 && <WorkView />}
                  {activeState === 3 && <ExperienceView />}
                  {activeState === 4 && <ProjectsView />}
                  {activeState === 5 && <ContactView />}

                  <div className="mx-auto flex max-w-6xl items-center justify-between border-t border-white/[0.08] px-6 py-8 pr-12 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase md:px-14 md:pr-16 lg:px-20">
                    <button
                      type="button"
                      onClick={() => goToState(activeState - 1)}
                      className="transition-colors hover:text-[#f4f4f0]"
                    >
                      ← {STATES[activeState - 1]?.label}
                    </button>
                    {activeState < 5 ? (
                      <button
                        type="button"
                        onClick={() => goToState(activeState + 1)}
                        className="transition-colors hover:text-[#f4f4f0]"
                      >
                        Next: {STATES[activeState + 1]?.label} ↓
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => goToState(0)}
                        className="transition-colors hover:text-[#f4f4f0]"
                      >
                        Return to Hero ↑
                      </button>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fixed Right-Side Vertical Progress Rail (00–05) */}
      <aside
        aria-label="Section progress"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex md:right-6"
      >
        {STATES.map((s) => {
          const isCurrent = activeState === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => goToState(s.id)}
              title={`${s.code} / ${s.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all duration-200 ${
                  isCurrent
                    ? "text-[#f4f4f0] opacity-100"
                    : "text-[#64748b] opacity-0 group-hover:opacity-100"
                }`}
              >
                {s.code}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  isCurrent
                    ? "w-6 bg-[#818cf8]"
                    : "w-3 bg-white/[0.18] group-hover:w-5 group-hover:bg-white/[0.45]"
                }`}
              />
            </button>
          );
        })}
      </aside>
    </section>
  );
}
