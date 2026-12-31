"use client";

import SplitFlapText from "@/components/react-bits/split-flap-text";
import { cn } from "@/lib/cn";

const rows = [
  { time: ["08:30"], system: ["QUANT"], status: ["TUNING", "READY"], hold: 4200 },
  { time: ["09:00"], system: ["BSBT"], status: ["REPLAYING", "TESTED"], hold: 5100 },
  { time: ["09:14"], system: ["RMS"], status: ["CHECKING", "IN LIMIT"], hold: 3600 },
  { time: ["09:15"], system: ["YANTRA"], status: ["TRADING", "FILLED"], hold: 2900 },
  { time: ["15:30"], system: ["BACKOFFICE"], status: ["MATCHING", "SETTLED"], hold: 6000 },
];

function Flaps({ words, width, hold, color, className }: { words: string[]; width: number; hold: number; color: string; className?: string }) {
  return (
    <SplitFlapText
      words={words}
      padTo={width}
      cycleDelay={hold}
      flipDuration={0.09}
      stagger={0.045}
      flipsPerChar={4}
      intro
      tileColor="#1b1b1b"
      textColor={color}
      tileRadius={3}
      gap="0.05em"
      fontSize="var(--flap)"
      depth={0.7}
      className={className}
      style={{ fontFamily: "var(--font-board-display)" }}
    />
  );
}

/** A station-style board showing where each system is in the trading day. */
export function FlapBoard() {
  return (
    <div className="overflow-hidden bg-[#0f0f0f] px-[clamp(1.25rem,5vw,5rem)] py-[clamp(1.25rem,2.4vw,2.25rem)] [--flap:calc((100vw-2.5rem)/16.4)] lg:[--flap:calc(90vw/25)]">
      <div className="grid gap-[clamp(0.4rem,0.6vw,0.6rem)]">
        {rows.map((row) => (
          <div key={row.system[0]} className="flex items-center justify-between">
            <Flaps words={row.time} width={5} hold={row.hold} color="#ffcc00" className={cn("!hidden lg:!inline-flex")} />
            <Flaps words={row.system} width={10} hold={row.hold} color="#ffffff" />
            <Flaps words={row.status} width={9} hold={row.hold} color="#ffcc00" />
          </div>
        ))}
      </div>
    </div>
  );
}
