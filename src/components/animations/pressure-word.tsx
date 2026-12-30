"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

const REST = 116;
const weightAt = (width: number) => Math.round(300 + (width - 75) * 9);

/** A word whose letters widen as the pointer passes, using the font's width axis. */
export function PressureWord({ word, className }: { word: string; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(root.children) as HTMLElement[];
    const current = letters.map(() => REST);
    let pointer: number | null = null;
    let raf = 0;

    const tick = () => {
      const rect = root.getBoundingClientRect();
      let moving = false;
      letters.forEach((letter, i) => {
        // Measure against even slots, not the live letter, so widths can't feed back.
        const slot = rect.left + ((i + 0.5) / letters.length) * rect.width;
        const near = pointer === null ? null : Math.max(0, 1 - Math.abs(pointer - slot) / (rect.width * 0.32));
        const goal = near === null ? REST : 84 + near * 41;
        current[i] += (goal - current[i]) * 0.14;
        if (Math.abs(goal - current[i]) > 0.1) moving = true;
        letter.style.fontStretch = `${current[i].toFixed(1)}%`;
        letter.style.fontWeight = String(weightAt(current[i]));
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      pointer = e.clientX;
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className={cn("flex select-none justify-between overflow-hidden", className)}>
      {Array.from(word).map((letter, i) => (
        <span key={i} style={{ fontStretch: `${REST}%`, fontWeight: weightAt(REST) }}>
          {letter}
        </span>
      ))}
    </div>
  );
}
