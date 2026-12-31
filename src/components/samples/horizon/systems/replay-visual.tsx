"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { pricePath } from "@/lib/random";

const TICKS = 180;
const W = 720;
const H = 230;
const path = pricePath(TICKS, 21).map((v, i) => ({ x: (i / (TICKS - 1)) * W, y: H - 16 - v * (H - 32) }));
const d = path.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("");
const trades = [22, 47, 78, 104, 131, 162];

/** Scrub or play a recorded session, one tick at a time. */
export function ReplayVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [at, setAt] = useState(96);
  const [stopped, setStopped] = useState(false);
  const playing = !stopped && !reduced;

  useEffect(() => {
    if (!playing || !inView) return;
    const id = window.setInterval(() => setAt((n) => (n + 1) % TICKS), 70);
    return () => window.clearInterval(id);
  }, [playing, inView]);

  const now = path[at];
  return (
    <div ref={ref} className="flex h-full flex-col justify-end gap-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" aria-hidden="true">
        <path d={d} fill="none" stroke="#7f9bff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={path.slice(0, at + 1).map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("")} fill="none" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {trades.map((t, i) => (
          <circle key={t} cx={path[t].x} cy={path[t].y} r="8" fill={t > at ? "#2b56ff" : i % 2 ? "#ff6a3d" : "#fff"} stroke={t > at ? "#7f9bff" : "#2b56ff"} strokeWidth="3" />
        ))}
        <path d={`M${now.x} 0V${H}`} stroke="#fff" strokeWidth="1.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 sm:flex-nowrap">
        <button type="button" onClick={() => setStopped(playing)} disabled={!!reduced} className="h-11 w-24 shrink-0 rounded-full bg-white font-semibold text-[#2b56ff] transition-colors hover:bg-[#05070e] hover:text-white disabled:hidden">
          {playing ? "Pause" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={TICKS - 1}
          value={at}
          aria-label="Position in the replay"
          onChange={(event) => {
            setStopped(true);
            setAt(Number(event.target.value));
          }}
          className="range max-sm:order-last max-sm:basis-full [--range-ring:#fff] [--range-track:#7f9bff]"
        />
        <span className="w-28 shrink-0 whitespace-nowrap text-right tabular-nums">Tick {at + 1} of {TICKS}</span>
      </div>
    </div>
  );
}
