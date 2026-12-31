"use client";

import { useState } from "react";

const LIMIT = 60;

/** Push an order past the limit and it stops at the gate. */
export function LimitVisual() {
  const [lots, setLots] = useState(42);
  const blocked = lots > LIMIT;
  return (
    <div className="flex h-full flex-col justify-end gap-4">
      <div className="relative h-24" aria-hidden="true">
        <div className="absolute inset-y-4 left-0 w-full rounded-2xl bg-[#c3d1ff]" />
        <div
          className="absolute inset-y-4 left-0 rounded-2xl transition-colors"
          style={{ width: `${Math.min(lots, LIMIT)}%`, backgroundColor: blocked ? "#ff6a3d" : "#2b56ff" }}
        />
        <div className="absolute inset-y-0 w-2 -translate-x-1/2 rounded-full bg-[#05070e]" style={{ left: `${LIMIT}%` }} />
      </div>
      <output className="block text-lg font-semibold leading-snug" htmlFor="limit-lots">
        {blocked ? `${lots} lots: stopped, over the ${LIMIT}-lot limit` : `${lots} lots: cleared, ${LIMIT - lots} left under the limit`}
      </output>
      <input id="limit-lots" type="range" min={1} max={100} value={lots} aria-label="Order size in lots" onChange={(event) => setLots(Number(event.target.value))} className="range [--range-ring:#fff] [--range-track:#9db3ff]" />
    </div>
  );
}
