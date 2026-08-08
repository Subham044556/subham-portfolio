"use client";

import { useEffect, useRef } from "react";
import HeroScene from "./HeroScene";
import HeroContent from "./HeroContent";
import Navbar from "@/components/navbar/Navbar";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = hero.getBoundingClientRect();

      const x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      const y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

      window.dispatchEvent(
        new CustomEvent("hero-mouse", {
          detail: { x, y },
        })
      );
    };

    hero.addEventListener("mousemove", handleMouseMove);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen w-full overflow-hidden"
    >
      <HeroScene />
      <HeroContent />
      <Navbar />
    </section>
  );
}