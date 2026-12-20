"use client";

import { useEffect, useState } from "react";
import HeroButtons from "./HeroButtons";

const NAME = "SUBHAM BISWAS";

export default function HeroContent({
  activeState,
  onExplore,
  onReset,
}: {
  activeState: number;
  onExplore: () => void;
  onReset: () => void;
}) {
  const [startName, setStartName] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const exploded = activeState >= 1;
  const hiddenForPages = activeState >= 2;

  useEffect(() => {
    const nameTimer = setTimeout(() => {
      setStartName(true);
    }, 3400);

    const subtitleTimer = setTimeout(() => {
      setShowSubtitle(true);
    }, 3400 + NAME.length * 75 + 250);

    const buttonsTimer = setTimeout(() => {
      setShowButtons(true);
    }, 3400 + NAME.length * 75 + 550);

    return () => {
      clearTimeout(nameTimer);
      clearTimeout(subtitleTimer);
      clearTimeout(buttonsTimer);
    };
  }, []);

  const showName = startName || exploded;

  if (hiddenForPages) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      <div
        className={`fixed transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exploded
            ? "top-6 left-[calc(100%-2rem)] -translate-x-full translate-y-0"
            : "top-1/2 left-[7%] translate-x-0 -translate-y-1/2 md:left-[14%]"
        }`}
      >
        <h1
          onClick={() => exploded && onReset()}
          data-cursor={exploded ? "HERO" : undefined}
          title={exploded ? "Return to Hero" : undefined}
          className={`whitespace-nowrap transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            exploded
              ? "pointer-events-auto cursor-pointer font-mono text-xs font-medium tracking-[0.2em] text-[#f4f4f0] uppercase hover:opacity-75"
              : "font-display text-5xl leading-[0.95] font-bold tracking-[-0.04em] text-[#f4f4f0] sm:text-6xl md:text-7xl lg:text-8xl"
          }`}
          aria-label={NAME}
        >
          {showName &&
            NAME.split("").map((letter, index) => (
              <span
                key={index}
                className="hero-letter"
                style={{
                  animationDelay: exploded ? "0s" : `${index * 0.075}s`,
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
        </h1>

        <div
          className={`transition-all duration-500 ${
            exploded
              ? "pointer-events-none -translate-y-4 opacity-0"
              : "opacity-100"
          }`}
        >
          <p
            className={`mt-6 max-w-[60ch] font-sans text-[15px] leading-[1.65] text-slate-300 transition-all duration-1000 md:text-base ${
              showSubtitle && !exploded
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            Industrial Design, NIT Rourkela (&apos;27). Engineering full-stack
            systems, AI backends, and sensor-driven physical hardware.
          </p>

          <div
            className={`mt-8 transition-all duration-1000 ${
              showButtons && !exploded
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div
              className={
                exploded ? "pointer-events-none" : "pointer-events-auto"
              }
            >
              <HeroButtons onExplore={onExplore} />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 animate-bounce font-mono text-[11px] tracking-[0.24em] text-[#64748b] uppercase transition-opacity duration-500 ${
          exploded ? "opacity-0" : "opacity-100"
        }`}
      >
        Scroll ↓
      </div>
    </div>
  );
}