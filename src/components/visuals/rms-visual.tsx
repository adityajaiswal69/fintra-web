"use client";

import { useRef } from "react";
import { useTicker } from "@/hooks/use-ticker";
import { cn } from "@/lib/cn";
import { noise } from "@/lib/random";

const LIMIT = 0.8;
const BOOKS = ["Strategy A", "Strategy B", "Strategy C", "Strategy D", "Strategy E"];

/** Exposure rises and falls against a hard limit. Whatever would cross it is held. */
export function RmsVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useTicker(ref, 900, 3);

  return (
    <div ref={ref} role="img" aria-label="Simulated exposure for five strategies against one limit" className="data relative grid h-full content-evenly gap-3">
      {BOOKS.map((name, i) => {
        const wanted = 0.25 + 0.72 * noise(Math.floor((frame + i) / 2), i + 5);
        const held = wanted > LIMIT;
        return (
          <div key={name}>
            <div className="flex justify-between text-base">
              <span className="text-white">{name}</span>
              <span className={held ? "font-semibold text-coral" : "text-rose"}>{held ? "Order held" : "Within limit"}</span>
            </div>
            <div className="relative mt-1.5 h-4 bg-plum-line/40">
              <span
                className={cn("block h-full origin-left transition-transform duration-700 ease-out", held ? "bg-coral" : "bg-up-bright")}
                style={{ transform: `scaleX(${Math.min(wanted, LIMIT).toFixed(3)})` }}
              />
              <span className="absolute -inset-y-1 w-0.5 bg-white" style={{ left: `${LIMIT * 100}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
