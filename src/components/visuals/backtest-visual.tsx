"use client";

import { useRef } from "react";
import { useTicker } from "@/hooks/use-ticker";
import { pricePath } from "@/lib/random";

const COUNT = 120;
const W = 600;
const PRICE = pricePath(COUNT, 8);
const x = (i: number) => (i / (COUNT - 1)) * W;
const y = (v: number) => 180 - v * 150;

/** Ticks replay left to right; the strategy's own result builds underneath. */
export function BacktestVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useTicker(ref, 90, 78);
  const head = 12 + (frame % (COUNT - 12));

  const trades = [];
  let result = 0;
  let side = 1;
  const equity: string[] = [];
  for (let i = 1; i <= head; i++) {
    result += side * (PRICE[i] - PRICE[i - 1]);
    equity.push(`${x(i).toFixed(1)},${(262 - result * 34).toFixed(1)}`);
    if (i % 12 === 0) {
      const next = PRICE[i] >= PRICE[i - 6] ? 1 : -1;
      if (next !== side) trades.push({ i, next });
      side = next;
    }
  }

  return (
    <div ref={ref} className="flex h-full flex-col">
      <svg viewBox={`0 0 ${W} 290`} className="min-h-0 w-full flex-1" role="img" aria-label="Simulated tick replay with buy and sell points and the running result below">
        {PRICE.slice(0, head + 1).map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r={2.6} fill="#f7c1ca" opacity={0.35 + 0.65 * (i / head)} />
        ))}
        {trades.map(({ i, next }) => (
          <path
            key={i}
            d={next > 0 ? "M0 20l8 13h-16z" : "M0 -20l8 -13h-16z"}
            transform={`translate(${x(i)} ${y(PRICE[i])})`}
            fill={next > 0 ? "#4fd9ba" : "#ff5436"}
          />
        ))}
        <line x1={x(head)} x2={x(head)} y1={0} y2={290} stroke="#ffffff" strokeWidth={1.5} />
        <circle cx={x(head)} cy={y(PRICE[head])} r={6} fill="#ffffff" />
        <line x1={0} x2={W} y1={262} y2={262} stroke="#6b3656" />
        <polyline points={equity.join(" ")} fill="none" stroke="#4fd9ba" strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <p className="data text-base text-rose">Dots are ticks. The green line is the running result.</p>
    </div>
  );
}
