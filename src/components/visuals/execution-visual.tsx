"use client";

import { useRef } from "react";
import { useTicker } from "@/hooks/use-ticker";
import { cn } from "@/lib/cn";
import { noise } from "@/lib/random";

const LEVELS = 5;
const SLICES = 16;

/** A parent order is cut into slices that fill against a moving book. */
export function ExecutionVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useTicker(ref, 420, 9);
  const filled = frame % (SLICES + 3);

  const level = (side: number, i: number) => 0.18 + 0.82 * noise(Math.floor((frame + i * 3 + side) / 2), i + side * 50);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Simulated order book with a large order being filled in small slices"
      className="data flex h-full flex-col justify-between gap-5"
    >
      <div className="grid flex-1 content-center gap-1.5">
        {[1, 0].map((side) =>
          Array.from({ length: LEVELS }, (_, n) => {
            const i = side ? LEVELS - 1 - n : n;
            const size = level(side, i);
            return (
              <div key={`${side}-${i}`} className={cn("grid grid-cols-[3rem_1fr] items-center gap-3", side === 0 && i === 0 && "mt-2")}>
                <span className="text-right text-sm text-rose">{Math.round(size * 900)}</span>
                <span
                  className={cn("block h-3.5 origin-left transition-transform duration-300 ease-out sm:h-4", side ? "bg-coral" : "bg-up-bright")}
                  style={{ transform: `scaleX(${size.toFixed(3)})`, opacity: 1 - i * 0.13 }}
                />
              </div>
            );
          }),
        )}
      </div>
      <div>
        <div className="flex justify-between text-base text-rose">
          <span>Parent order</span>
          <span>
            {Math.min(filled, SLICES)} of {SLICES} slices filled
          </span>
        </div>
        <div className="mt-2 grid gap-1" style={{ gridTemplateColumns: `repeat(${SLICES}, 1fr)` }}>
          {Array.from({ length: SLICES }, (_, i) => (
            <span key={i} className={cn("h-7 transition-colors duration-200", i < filled ? "bg-white" : "bg-plum-line/60")} />
          ))}
        </div>
      </div>
    </div>
  );
}
