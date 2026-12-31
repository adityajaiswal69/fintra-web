"use client";

import { useState } from "react";
import { pricePath } from "@/lib/random";

const start = [
  { name: "Strategies", share: 35, color: "#2b56ff" },
  { name: "Index funds", share: 25, color: "#8fa9ff" },
  { name: "Bonds", share: 20, color: "#05070e" },
  { name: "Gold", share: 10, color: "#ff6a3d" },
  { name: "Cash", share: 10, color: "#c9d3ee" },
];
const STEP = 5;

const curves = start.map((_, i) => pricePath(60, 100 + i * 7));

/** A sample portfolio. Raising one part takes the same amount from the largest of the others. */
export function PortfolioPhone() {
  const [parts, setParts] = useState(start);

  const change = (index: number, by: number) => {
    const others = parts.map((part, i) => ({ i, share: part.share })).filter(({ i, share }) => i !== index && (by < 0 || share >= STEP));
    if (!others.length || parts[index].share + by < 0) return;
    const other = others.reduce((a, b) => (by > 0 ? (b.share > a.share ? b : a) : b.share < a.share ? b : a)).i;
    setParts(parts.map((part, i) => (i === index ? { ...part, share: part.share + by } : i === other ? { ...part, share: part.share - by } : part)));
  };

  // The shape only shows that a mix behaves differently from its parts. It carries no scale and no return.
  const mix = curves[0].map((_, t) => parts.reduce((sum, part, i) => sum + (curves[i][t] * part.share) / 100, 0));
  const low = Math.min(...mix);
  const span = Math.max(...mix) - low || 1;
  const path = mix.map((v, t) => `${t ? "L" : "M"}${((t / 59) * 300).toFixed(1)} ${(96 - ((v - low) / span) * 84).toFixed(1)}`).join("");

  return (
    <div className="mx-auto w-full max-w-[370px] rounded-[52px] bg-[#05070e] p-[11px] shadow-[0_50px_90px_-30px_rgba(20,40,120,0.55),inset_0_0_0_2px_#3a4568]">
      <div className="overflow-hidden rounded-[42px] bg-white px-3.5 pb-6 pt-4 sm:px-5">
        <div className="mx-auto h-6 w-24 rounded-full bg-[#05070e]" />
        <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">Sample portfolio</h3>
        <p className="text-[#4c5a85]">Simulated, for illustration</p>
        <svg viewBox="0 0 300 104" className="mt-4 w-full overflow-visible" aria-hidden="true">
          <path d={`${path}L300 104L0 104Z`} fill="#eaf0ff" />
          <path d={path} fill="none" stroke="#2b56ff" strokeWidth="3" strokeLinejoin="round" />
        </svg>
        <div className="mt-4 flex h-4 gap-[3px] overflow-hidden rounded-full" aria-hidden="true">
          {parts.map((part) => (
            <span key={part.name} className="transition-[flex-grow] duration-300" style={{ flexGrow: part.share, flexBasis: 0, backgroundColor: part.color }} />
          ))}
        </div>
        <ul className="mt-3">
          {parts.map((part, i) => (
            <li key={part.name} className="flex items-center gap-1.5 py-1 sm:gap-2.5">
              <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: part.color }} />
              <span className="flex-1 whitespace-nowrap font-medium">{part.name}</span>
              <button type="button" aria-label={`Less in ${part.name}`} disabled={part.share === 0} onClick={() => change(i, -STEP)} className="size-11 rounded-full bg-[#eaf0ff] text-xl font-semibold transition-colors hover:bg-[#c3d1ff] disabled:opacity-40">
                −
              </button>
              <span className="w-12 text-center font-semibold tabular-nums" aria-live="polite">
                {part.share}%
              </span>
              <button type="button" aria-label={`More in ${part.name}`} disabled={part.share === 100} onClick={() => change(i, STEP)} className="size-11 rounded-full bg-[#eaf0ff] text-xl font-semibold transition-colors hover:bg-[#c3d1ff] disabled:opacity-40">
                +
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
