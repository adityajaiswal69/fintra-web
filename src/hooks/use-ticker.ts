"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useState, type RefObject } from "react";

/** Counts up while the element is on screen. Holds still for reduced motion. */
export function useTicker(ref: RefObject<Element | null>, interval: number, start = 0) {
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const [frame, setFrame] = useState(start);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setInterval(() => setFrame((f) => f + 1), interval);
    return () => window.clearInterval(id);
  }, [inView, reduced, interval]);

  return frame;
}
