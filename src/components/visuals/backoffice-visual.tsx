"use client";

import { useRef } from "react";
import { useTicker } from "@/hooks/use-ticker";
import { cn } from "@/lib/cn";
import { noise } from "@/lib/random";

const ROWS = 6;
const STAGES = ["Order", "Trade", "Ledger"];

/** Rows tick across from order to trade to ledger until the day is closed. */
export function BackofficeVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useTicker(ref, 260, 13);
  const step = frame % (ROWS * STAGES.length + 9);

  return (
    <div ref={ref} role="img" aria-label="Simulated records being matched from order to trade to ledger" className="data grid h-full content-evenly">
      <div className="grid grid-cols-[1.3fr_repeat(3,1fr)] text-base text-rose">
        <span>Quantity</span>
        {STAGES.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      {Array.from({ length: ROWS }, (_, r) => (
        <div key={r} className="grid grid-cols-[1.3fr_repeat(3,1fr)] items-center border-t border-plum-line/70 py-2 text-lg text-white">
          <span>{(25 * (1 + Math.floor(noise(r, 3) * 40))).toLocaleString("en-IN")}</span>
          {STAGES.map((s, c) => {
            const done = r * STAGES.length + c < step;
            return (
              <svg key={s} viewBox="0 0 24 24" className="size-6">
                <circle cx="12" cy="12" r="10" className={cn("transition-colors duration-200", done ? "fill-up-bright" : "fill-plum-line/60")} />
                <path
                  d="M7 12.5l3.4 3.4L17 9"
                  fill="none"
                  stroke="#2a0a1f"
                  strokeWidth="2.6"
                  strokeDasharray="16"
                  strokeDashoffset={done ? 0 : 16}
                  className="transition-[stroke-dashoffset] duration-300"
                />
              </svg>
            );
          })}
        </div>
      ))}
    </div>
  );
}
