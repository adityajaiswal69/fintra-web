"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const rows = [
  { name: "Index", ordered: 600, traded: 600 },
  { name: "Banks", ordered: 450, traded: 450 },
  { name: "Metal", ordered: 300, traded: 250 },
  { name: "Energy", ordered: 200, traded: 200 },
];

/** The evening match: orders on one side, trades on the other, one break found. */
export function LedgerVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const checked = reduced ? rows.length : step;

  useEffect(() => {
    if (!seen || step >= rows.length) return;
    const id = window.setTimeout(() => setStep(step + 1), 550);
    return () => window.clearTimeout(id);
  }, [seen, step]);

  return (
    <div ref={ref} className="rounded-[20px] bg-white p-3 sm:p-4">
      <table className="w-full whitespace-nowrap text-left text-[0.95rem] tabular-nums sm:text-lg">
        <thead className="text-[#6b4030]">
          <tr>
            <th className="px-1 py-2 font-medium sm:px-3">Lots</th>
            <th className="px-1 py-2 text-right font-medium sm:px-3">Ordered</th>
            <th className="px-1 py-2 text-right font-medium sm:px-3">Traded</th>
            <th className="px-1 py-2 sm:w-28 text-right font-medium sm:px-3">Match</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const done = i < checked;
            const gap = row.ordered - row.traded;
            return (
              <tr key={row.name} className="border-t border-[#ffdccd] transition-colors duration-500" style={{ backgroundColor: done && gap ? "#ffd9c9" : "transparent" }}>
                <td className="px-1 py-3 font-medium sm:px-3">{row.name}</td>
                <td className="px-1 py-3 text-right sm:px-3">{row.ordered}</td>
                <td className="px-1 py-3 text-right sm:px-3">{row.traded}</td>
                <td className="px-1 py-3 text-right font-semibold transition-opacity duration-500 sm:px-3" style={{ opacity: done ? 1 : 0 }}>
                  {gap ? `${gap} short` : "Yes"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button type="button" onClick={() => setStep(0)} disabled={checked < rows.length || !!reduced} className="mt-2 h-11 rounded-full px-1 font-medium underline sm:px-3 underline-offset-4 disabled:invisible">
        Match again
      </button>
    </div>
  );
}
