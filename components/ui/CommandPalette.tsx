"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FileText,
  Layers,
  Search,
  X,
} from "lucide-react";
import { PORTFOLIO_OWNER } from "@/lib/data/portfolio";

interface CommandAction {
  id: string;
  label: string;
  meta: string;
  group: "Sections" | "Routes" | "Actions";
  keywords: string;
  onSelect: () => void;
  icon: "section" | "external" | "copy" | "resume";
}

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const navigateToState = useCallback(
    (stateIdx: number) => {
      setOpen(false);
      if (pathname === "/") {
        window.dispatchEvent(
          new CustomEvent("portfolio-navigate", { detail: { state: stateIdx } })
        );
      } else {
        router.push(stateIdx === 0 ? "/" : `/?state=${stateIdx}`);
      }
    },
    [pathname, router]
  );

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: "state-0",
        label: "00 / Hero — Flower Field",
        meta: "State 00",
        group: "Sections",
        keywords: "home hero flower particle crystal",
        icon: "section",
        onSelect: () => navigateToState(0),
      },
      {
        id: "state-1",
        label: "01 / Index — Morphing Sculpture",
        meta: "State 01",
        group: "Sections",
        keywords: "index navigation sculpture",
        icon: "section",
        onSelect: () => navigateToState(1),
      },
      {
        id: "state-2",
        label: "02 / Work — Selected Case Studies",
        meta: "State 02",
        group: "Sections",
        keywords: "work case studies capstone heelmate teachbetter trimmer",
        icon: "section",
        onSelect: () => navigateToState(2),
      },
      {
        id: "state-3",
        label: "03 / Experience — Timeline & NIT Rourkela",
        meta: "State 03",
        group: "Sections",
        keywords: "experience timeline teachbetter baker hughes nit rourkela",
        icon: "section",
        onSelect: () => navigateToState(3),
      },
      {
        id: "state-4",
        label: "04 / Projects — Bento & Workbench",
        meta: "State 04",
        group: "Sections",
        keywords: "projects hls skillx smart sentry mystery message fatigue",
        icon: "section",
        onSelect: () => navigateToState(4),
      },
      {
        id: "state-5",
        label: "05 / Contact — Signal & Direct Inquiry",
        meta: "State 05",
        group: "Sections",
        keywords: "contact email rourkela inquiry",
        icon: "section",
        onSelect: () => navigateToState(5),
      },
      {
        id: "route-resume",
        label: "Open Resume / Technical CV",
        meta: "/resume",
        group: "Routes",
        keywords: "resume cv education skills",
        icon: "resume",
        onSelect: () => {
          setOpen(false);
          router.push("/resume");
        },
      },
      {
        id: "action-github",
        label: "Open GitHub Profile (Subham044556)",
        meta: "github.com",
        group: "Actions",
        keywords: "github code repositories Subham044556",
        icon: "external",
        onSelect: () => {
          setOpen(false);
          window.open(PORTFOLIO_OWNER.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "action-email",
        label: copied ? "Email Copied to Clipboard" : "Copy Email Address",
        meta: PORTFOLIO_OWNER.email,
        group: "Actions",
        keywords: "copy email mail contact",
        icon: "copy",
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // Clipboard unavailable
          }
        },
      },
    ],
    [copied, navigateToState, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.meta.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        setQuery("");
        setActiveIdx(0);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };

    const handleOpenEvent = () => {
      setOpen(true);
      setQuery("");
      setActiveIdx(0);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleOpenEvent);
    };
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].onSelect();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[#05070e]/75 px-4 pt-[14vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0f1c]/90 text-[#f4f4f0] shadow-[0_32px_90px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-[#64748b]"
                strokeWidth={1.25}
              />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to section, open route, or copy email..."
                className="w-full bg-transparent text-sm text-[#f4f4f0] placeholder-[#64748b] outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] text-[#94a3b8] transition-colors hover:border-white/[0.22] hover:text-[#f4f4f0]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center font-mono text-xs text-[#64748b]">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-white/[0.08] text-[#f4f4f0]"
                          : "text-[#94a3b8] hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0d1221] text-[#818cf8]">
                          {item.icon === "section" && (
                            <Layers className="h-3.5 w-3.5" strokeWidth={1.25} />
                          )}
                          {item.icon === "resume" && (
                            <FileText className="h-3.5 w-3.5" strokeWidth={1.25} />
                          )}
                          {item.icon === "external" && (
                            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                          )}
                          {item.icon === "copy" &&
                            (copied ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.25} />
                            ) : (
                              <Copy className="h-3.5 w-3.5" strokeWidth={1.25} />
                            ))}
                        </span>
                        <span className="text-sm">{item.label}</span>
                      </div>

                      <span className="font-mono text-[11px] text-[#64748b]">
                        {item.meta}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-[#64748b] uppercase">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <div className="flex items-center gap-1">
                <Command className="h-3 w-3" strokeWidth={1.25} />
                <span>K</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
