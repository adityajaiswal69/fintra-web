"use client";

import { useState } from "react";
import { noise } from "@/lib/random";
import { cn } from "@/lib/cn";

const COLS = 11;
const ROWS = 8;
const LUCKY = 1 * COLS + 1;
const PLATEAU = 4 * COLS + 7;
const cells = Array.from({ length: COLS * ROWS }, (_, n) => {
  const c = n % COLS;
  const r = Math.floor(n / COLS);
  if (n === LUCKY) return 0.98;
  return Math.min(1, Math.exp(-(((c - 7) / 2.7) ** 2) - ((r - 4) / 2.3) ** 2) * 0.86 + noise(c + 3, r + 5) * 0.16);
});

function holding(n: number) {
  let good = 0;
  let all = 0;
  for (let dr = -1; dr <= 1; dr++)
    for (let dc = -1; dc <= 1; dc++) {
      const c = (n % COLS) + dc;
      const r = Math.floor(n / COLS) + dr;
      if ((!dr && !dc) || c < 0 || r < 0 || c >= COLS || r >= ROWS) continue;
      all++;
      if (cells[r * COLS + c] > 0.45) good++;
    }
  return { good, all };
}

/** A settings sweep. Pick a cell to see whether its neighbours hold up too. */
export function PlateauVisual() {
  const [pick, setPick] = useState(PLATEAU);
  const { good, all } = holding(pick);
  return (
    <div className="flex h-full flex-col justify-end gap-4">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }} aria-hidden="true">
        {cells.map((score, n) => (
          <span
            key={n}
            onPointerEnter={() => setPick(n)}
            className={cn("aspect-square rounded-[5px]", n === pick && "outline-3 outline-offset-1 outline-[#ff6a3d]")}
            style={{ backgroundColor: `color-mix(in oklab, #2b56ff ${Math.round(score * 100)}%, #dbe5ff)` }}
          />
        ))}
      </div>
      <p aria-live="polite" className="min-h-[2lh] text-lg font-semibold leading-snug">
        {good} of {all} neighbours also hold up. {good === all ? "Worth testing." : good < 3 ? "Probably luck." : "Near the edge."}
      </p>
      <div className="flex flex-wrap gap-2">
        {[
          { label: "Wide plateau", cell: PLATEAU },
          { label: "Lucky cell", cell: LUCKY },
        ].map((option) => (
          <button key={option.label} type="button" aria-pressed={pick === option.cell} onClick={() => setPick(option.cell)} className="h-11 rounded-full border border-[#9db3ff] px-4 font-medium transition-colors hover:border-[#05070e] aria-pressed:border-[#05070e] aria-pressed:bg-[#05070e] aria-pressed:text-white">
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
