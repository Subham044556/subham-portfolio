import { Suspense } from "react";
import Hero from "@/components/hero/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#05070e] text-[#f4f4f0] overflow-hidden">
      <Suspense fallback={null}>
        <Hero />
      </Suspense>
    </main>
  );
}