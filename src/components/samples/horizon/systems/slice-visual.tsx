"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { noise } from "@/lib/random";

const TOTAL = 1200;
const options = [1, 6, 24];

/** The same order sent whole, or split into slices the market barely notices. */
export function SliceVisual() {
  const [slices, setSlices] = useState(24);
  const impact = { 1: 1, 6: 0.42, 24: 0.16 }[slices]!;
  return (
    <div className="flex h-full flex-col justify-end gap-5">
      <div className="relative flex h-52 lg:h-[330px] items-end gap-[3px]" role="img" aria-label={`Order sent in ${slices} part${slices > 1 ? "s" : ""}; the more parts, the smaller each one looks next to normal market volume`}>
        {Array.from({ length: 48 }, (_, i) => {
          const start = slices === 1 ? 22 : 0;
          const gap = slices === 1 ? 48 : 48 / slices;
          const ours = i >= start && (i - start) % gap === 0;
          const other = 12 + noise(i, 4) * 16;
          return (
            <span key={i} className="flex h-full flex-1 flex-col justify-end">
              {ours && (
                <motion.span
                  key={slices}
                  initial={{ height: 0 }}
                  animate={{ height: `${impact * 78}%` }}
                  transition={{ duration: 0.5, delay: slices === 1 ? 0 : i * 0.012, ease: [0.2, 0.7, 0.2, 1] }}
                  className="rounded-t-[3px] bg-[#ff6a3d]"
                />
              )}
              <span className="rounded-[2px] bg-[#34437a]" style={{ height: `${other}%` }} />
            </span>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-lg font-semibold">
          {slices === 1 ? `${TOTAL.toLocaleString("en-IN")} lots, all at once` : `${TOTAL.toLocaleString("en-IN")} lots as ${slices} slices of ${TOTAL / slices}`}
        </p>
        <div role="group" aria-label="Number of slices" className="flex gap-1 rounded-full bg-[#1a2348] p-1">
          {options.map((n) => (
            <button key={n} type="button" aria-pressed={slices === n} onClick={() => setSlices(n)} className="h-11 min-w-14 rounded-full px-4 font-medium transition-colors hover:bg-[#2c3a70] aria-pressed:bg-white aria-pressed:text-[#05070e]">
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
