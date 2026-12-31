"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { zones, type ZoneId } from "@/content/strategies";
import { noise, pricePath } from "@/lib/random";
import { gutter, sectionTitle } from "./type";

const N = 376;
const W = 1200;
const H = 340;
const line = pricePath(N, 58).map((v, i) => [(i / (N - 1)) * W, H - 30 - v * (H - 60)] as const);
const trace = (from: number, to: number) =>
  line
    .slice(from, to + 1)
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join("");

/** Minutes held, as [from, to] on one trading day. */
const holds: Record<ZoneId, [number, number][]> = {
  high: Array.from({ length: 110 }, (_, i) => {
    const at = Math.floor(3 + i * 3.35 + noise(i, 8) * 2);
    return [at, at + 1];
  }),
  medium: [[14, 58], [83, 121], [160, 214], [241, 268], [305, 356]],
  low: [[0, N - 1]],
};
const span: Record<ZoneId, string> = {
  high: "Held for less than a second",
  medium: "Held for minutes, hours or a few days",
  low: "Held for weeks or months",
};

export function FrequencySection() {
  const [id, setId] = useState<ZoneId>("medium");
  const zone = zones.find((item) => item.id === id)!;

  return (
    <section id="frequency" className={`${gutter} bg-[#ff6a3d] py-[clamp(4.5rem,8vw,8rem)] [--focus:#05070e]`}>
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className={`${sectionTitle} max-w-[13ch]`}>Same day, three speeds of trading</h2>
          <div role="group" aria-label="Trading frequency" className="flex w-full gap-1 rounded-full bg-[#05070e] p-1.5 text-white sm:w-auto">
            {zones.map((item) => (
              <button key={item.id} type="button" aria-pressed={id === item.id} onClick={() => setId(item.id)} className="h-12 flex-1 rounded-full px-6 text-lg font-semibold transition-colors hover:bg-[#2a2f45] focus-visible:outline-white aria-pressed:bg-white aria-pressed:text-[#05070e] sm:flex-none">
                {item.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-[240px] w-full overflow-visible sm:h-[340px]" role="img" aria-label={`${zone.name}: thick white parts of the line show when a position is held during one simulated day`}>
            <path d={trace(0, N - 1)} fill="none" stroke="#05070e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <AnimatePresence mode="wait">
              <motion.g key={id} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                {holds[id].map(([from, to], i) => (
                  <motion.path
                    key={from}
                    d={trace(from, to)}
                    fill="none"
                    stroke="#fff"
                    strokeWidth="7"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: id === "high" ? 0.05 : 0.35, delay: id === "high" ? i * 0.006 : i * 0.12 }}
                  />
                ))}
              </motion.g>
            </AnimatePresence>
          </svg>
          <div className="mt-3 flex justify-between border-t-2 border-[#05070e] pt-3 font-medium tabular-nums">
            <span>09:15</span>
            <span className="hidden sm:inline">White: a position is open</span>
            <span>15:30</span>
          </div>
        </div>

        <div aria-live="polite" className="mt-10 grid gap-x-16 gap-y-3 lg:min-h-[7.5rem] lg:grid-cols-2">
          <p className="text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.035em]">{span[id]}</p>
          <p className="max-w-[52ch] text-xl leading-snug">{zone.note}</p>
        </div>
      </div>
    </section>
  );
}
