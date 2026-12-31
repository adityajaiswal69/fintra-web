"use client";

import { useMotionValue, type MotionValue } from "motion/react";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";

const DayContext = createContext<MotionValue<number> | null>(null);

/** Minutes since midnight, driven by scroll. */
export function useDayMinutes() {
  const value = useContext(DayContext);
  if (!value) throw new Error("useDayMinutes needs a DayProvider");
  return value;
}

/**
 * Turns scroll position into a time of day. Every section carries data-minutes;
 * the clock reads that time when the section is centred and blends in between.
 */
export function DayProvider({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const minutes = useMotionValue(530);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let stops: { at: number; minutes: number }[] = [];

    const update = () => {
      const y = window.scrollY;
      const next = stops.findIndex((stop) => stop.at >= y);
      if (next === 0) minutes.set(stops[0].minutes);
      else if (next === -1) minutes.set(stops[stops.length - 1]?.minutes ?? 530);
      else {
        const a = stops[next - 1];
        const b = stops[next];
        minutes.set(a.minutes + ((y - a.at) / (b.at - a.at)) * (b.minutes - a.minutes));
      }
    };
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      stops = Array.from(root.querySelectorAll<HTMLElement>("[data-minutes]")).map((el) => {
        const rect = el.getBoundingClientRect();
        const middle = rect.top + window.scrollY + rect.height / 2 - window.innerHeight / 2;
        return { at: Math.min(max, Math.max(0, middle)), minutes: Number(el.dataset.minutes) };
      });
      update();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, [minutes]);

  return (
    <DayContext value={minutes}>
      <div ref={rootRef}>{children}</div>
    </DayContext>
  );
}
