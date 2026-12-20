"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Command } from "lucide-react";

const navItems = [
  { name: "Work", state: 2 },
  { name: "Experience", state: 3 },
  { name: "Projects", state: 4 },
  { name: "Contact", state: 5 },
];

export default function Navbar({
  visibleState,
  onSelectState,
}: {
  visibleState: boolean;
  onSelectState: (state: number) => void;
}) {
  const [introDone, setIntroDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroDone(true);
    }, 3400);

    return () => clearTimeout(timer);
  }, []);

  const isShown = introDone && visibleState;

  return (
    <nav
      aria-hidden={!isShown}
      className={`fixed top-5 left-1/2 z-40 w-[92%] max-w-5xl -translate-x-1/2 transition-all duration-700 ease-out ${
        isShown
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-6 opacity-0"
      }`}
    >
      <div className="relative flex h-14 items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0d1221]/60 px-5 backdrop-blur-xl md:px-6">
        {/* LOGO */}
        <button
          type="button"
          onClick={() => onSelectState(0)}
          className="group flex items-center gap-3 text-left"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] font-mono text-xs font-medium text-[#f4f4f0] transition-colors group-hover:border-white/[0.25]">
            SB
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase sm:block">
            NIT Rourkela · ID &apos;27
          </span>
        </button>

        {/* DESKTOP NAV */}
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => onSelectState(item.state)}
              className="group relative font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase transition-colors hover:text-[#f4f4f0]"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#818cf8] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}

          <Link
            href="/resume"
            className="font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase transition-colors hover:text-[#f4f4f0]"
          >
            Resume
          </Link>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#94a3b8] transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
          >
            <Command className="h-3 w-3" strokeWidth={1.25} />
            <span>K</span>
          </button>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] md:hidden"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <span
              className={`block h-px w-4 bg-[#f4f4f0] transition-transform duration-300 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-[#f4f4f0] transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`mt-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0f1c]/90 backdrop-blur-xl transition-all duration-400 md:hidden ${
          menuOpen && isShown ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col p-2.5">
          {navItems.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onSelectState(item.state);
              }}
              className="rounded-xl px-4 py-2.5 text-left font-mono text-xs tracking-[0.16em] text-[#94a3b8] uppercase transition-colors hover:bg-white/[0.05] hover:text-[#f4f4f0]"
            >
              {item.name}
            </button>
          ))}
          <Link
            href="/resume"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-4 py-2.5 font-mono text-xs tracking-[0.16em] text-[#94a3b8] uppercase transition-colors hover:bg-white/[0.05] hover:text-[#f4f4f0]"
          >
            Resume
          </Link>
        </div>
      </div>
    </nav>
  );
}