import type { Metadata } from "next";
import {
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import FilmGrain from "@/components/ui/FilmGrain";
import MagneticCursor from "@/components/ui/MagneticCursor";
import CommandPalette from "@/components/ui/CommandPalette";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-marquee",
});

export const metadata: Metadata = {
  title: "Subham Biswas — Industrial Design & Systems Engineering",
  description:
    "B.Tech in Industrial Design, NIT Rourkela (Batch of 2027). Bridging Full-Stack Software Engineering, AI/ML Systems, and Hardware Product Design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable} ${inter.variable} ${syne.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05070e] font-sans text-[#f4f4f0] selection:bg-indigo-500/25 selection:text-[#f4f4f0]">
        <FilmGrain />
        <MagneticCursor />
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}
