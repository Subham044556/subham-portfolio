"use client";

import { useEffect, useState } from "react";
import HeroButtons from "./HeroButtons";

const name = "SUBHAM BISWAS";

export default function HeroContent() {
  const [startName, setStartName] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    // Crystal + particle intro takes approximately 4 seconds
    const nameTimer = setTimeout(() => {
      setStartName(true);
    }, 4000);

    // Wait until the name animation finishes
    const subtitleTimer = setTimeout(() => {
      setShowSubtitle(true);
    }, 4000 + name.length * 90 + 400);

    // Buttons appear slightly after subtitle
    const buttonsTimer = setTimeout(() => {
      setShowButtons(true);
    }, 4000 + name.length * 90 + 800);

    return () => {
      clearTimeout(nameTimer);
      clearTimeout(subtitleTimer);
      clearTimeout(buttonsTimer);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-20">

      <div className="absolute left-[20%] top-1/2 -translate-y-1/2">

        {/* NAME */}
        <h1
          className="text-6xl font-semibold tracking-[0.08em] text-white md:text-7xl lg:text-8xl"
          aria-label={name}
        >
          {startName &&
            name.split("").map((letter, index) => (
              <span
                key={index}
                className="hero-letter"
                style={{
                  animationDelay: `${index * 0.09}s`,
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </span>
            ))}
        </h1>

        {/* DESCRIPTION */}
        <p
          className={`mt-6 max-w-xl text-lg leading-relaxed text-gray-400 transition-all duration-1000 md:text-xl ${
            showSubtitle
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          Building digital experiences through design and engineering.
        </p>

        {/* BUTTONS */}
        <div
          className={`mt-8 transition-all duration-1000 ${
            showButtons
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="pointer-events-auto">
            <HeroButtons />
          </div>
        </div>
      </div>

      {/* SCROLL */}
      <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-sm text-gray-500 animate-bounce">
        Scroll ↓
      </div>
    </div>
  );
}