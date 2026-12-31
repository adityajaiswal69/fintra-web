import type { Metadata } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { BoardContact } from "@/components/samples/board/board-contact";
import { BoardHeader } from "@/components/samples/board/board-header";
import { BoardHero } from "@/components/samples/board/board-hero";
import { DeskTiles } from "@/components/samples/board/desk-tiles";
import { SystemFlaps } from "@/components/samples/board/system-flaps";
import { WealthTiles } from "@/components/samples/board/wealth-tiles";

const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin", "latin-ext"], variable: "--font-board-display" });
const body = Sofia_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-board-body" });

export const metadata: Metadata = { title: "Fintra | Trading board sample", robots: { index: false } };

export default function BoardPage() {
  return (
    <div
      data-sample="board"
      className={`${display.variable} ${body.variable} bg-[#ffcc00] text-[#0f0f0f] [font-family:var(--font-board-body)]`}
      style={{ "--focus": "#d7261e" } as React.CSSProperties}
    >
      <BoardHeader />
      <main id="main">
        <BoardHero />
        {/* Tiles sit on black with a small gap, so the gaps read as heavy rules. */}
        <div className="grid gap-1.5 bg-[#0f0f0f] py-1.5">
          <DeskTiles />
          <SystemFlaps />
          <WealthTiles />
        </div>
        <BoardContact />
      </main>
    </div>
  );
}
