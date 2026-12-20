"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Command } from "lucide-react";

const NAV_ROUTES = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "Resume", href: "/resume" },
];

export default function StandaloneShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#05070e] text-[#f4f4f0]">
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#05070e]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-2.5">
            <Link
              href="/?state=1"
              data-cursor="INDEX"
              className="group inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0d1221]/60 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase backdrop-blur-xl transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={1.25}
              />
              <span>Index</span>
            </Link>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              data-cursor="CMD"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d1221]/60 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] uppercase backdrop-blur-xl transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
            >
              <Command className="h-3 w-3" strokeWidth={1.25} />
              <span>K</span>
            </button>
          </div>

          <nav
            aria-label="Section routes"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#0b0f1c]/80 p-1 lg:flex"
          >
            {NAV_ROUTES.map((route) => {
              const active = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`rounded-full px-3.5 py-1 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                    active
                      ? "bg-[#f4f4f0] text-[#05070e]"
                      : "text-[#94a3b8] hover:text-[#f4f4f0]"
                  }`}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            data-cursor="HERO"
            className="font-mono text-xs font-medium tracking-[0.18em] text-[#f4f4f0] uppercase transition-opacity hover:opacity-70"
          >
            SUBHAM BISWAS
          </Link>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        {children}
      </motion.main>
    </div>
  );
}
