import Link from "next/link";

export default function HeroButtons({
  onExplore,
}: {
  onExplore: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-3.5">
      <button
        type="button"
        data-cursor="EXPLORE"
        onClick={onExplore}
        className="inline-flex h-11 items-center rounded-full bg-[#f4f4f0] px-7 font-mono text-[11px] font-medium tracking-[0.18em] text-[#05070e] uppercase transition-opacity hover:opacity-90"
      >
        Explore
      </button>

      <Link
        href="/resume"
        data-cursor="OPEN"
        className="inline-flex h-11 items-center rounded-full border border-white/[0.14] bg-[#0d1221]/60 px-7 font-mono text-[11px] tracking-[0.18em] text-[#f4f4f0] uppercase backdrop-blur-xl transition-colors hover:border-white/[0.28] hover:bg-[#0d1221]"
      >
        Resume
      </Link>
    </div>
  );
}