"use client";

import { useRef } from "react";
import { useTicker } from "@/hooks/use-ticker";
import { noise } from "@/lib/random";

const COLS = 14;
const ROWS = 9;

const SCORES = Array.from({ length: COLS * ROWS }, (_, n) => {
  const c = n % COLS;
  const r = Math.floor(n / COLS);
  const hill = Math.exp(-(((c - 8.4) / 3.4) ** 2) - ((r - 4) / 2.3) ** 2);
  const lucky = c === 2 && r === 1 ? 0.95 : 0;
  return Math.min(1, Math.max(lucky, hill * 0.92 + noise(c, r) * 0.2));
});

/** A settings sweep: a broad plateau that holds, and one lucky cell that doesn't. */
export function QuantVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useTicker(ref, 70, COLS * ROWS);
  const scanned = frame % (COLS * ROWS + 60);

  return (
    <div ref={ref} role="img" aria-label="Simulated grid of strategy settings, with a wide area of strong results" className="flex h-full flex-col gap-3">
      <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
        {SCORES.map((score, n) => {
          const heat = Math.round(score * 100);
          const color =
            score > 0.5
              ? `color-mix(in oklab, #ff5436 ${(heat - 50) * 2}%, #8c2c55)`
              : `color-mix(in oklab, #8c2c55 ${heat * 2}%, #4a1a3a)`;
          return (
            <span
              key={n}
              className="min-h-4 transition-[background-color,transform] duration-300"
              style={{ backgroundColor: n < scanned ? color : "#4a1a3a", transform: n === scanned ? "scale(1.35)" : undefined }}
            />
          );
        })}
      </div>
      <p className="data text-base text-rose">Each cell is one pair of settings. Brighter held up better.</p>
    </div>
  );
}
