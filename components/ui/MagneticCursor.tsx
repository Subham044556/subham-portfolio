"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], input, textarea, [data-cursor]"
      );

      setLabel(tagged?.getAttribute("data-cursor") || null);
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) return null;

  const ringSize = label ? 58 : isHoveringInteractive ? 40 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] hidden md:block"
    >
      {/* Spring-lagged outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          borderColor: label
            ? "rgba(129, 140, 248, 0.75)"
            : isHoveringInteractive
              ? "rgba(244, 244, 240, 0.45)"
              : "rgba(244, 244, 240, 0.22)",
          backgroundColor: label
            ? "rgba(13, 18, 33, 0.78)"
            : "rgba(13, 18, 33, 0)",
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {label && (
          <span className="font-mono text-[9px] font-medium tracking-[0.18em] text-[#f4f4f0] uppercase">
            {label}
          </span>
        )}
      </motion.div>

      {/* 8px precision dot */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: label ? 0 : isHoveringInteractive ? 0.65 : 1,
          opacity: label ? 0 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-[#f4f4f0]"
      />
    </div>
  );
}
