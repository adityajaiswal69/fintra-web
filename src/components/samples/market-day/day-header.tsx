"use client";

import { motion, useTransform } from "motion/react";
import { site } from "@/content/site";
import { useDayMinutes } from "./day-provider";

const pad = (n: number) => String(n).padStart(2, "0");

export function DayHeader() {
  const minutes = useDayMinutes();
  const time = useTransform(minutes, (m) => `${pad(Math.floor(m / 60))}:${pad(Math.floor(m % 60))}`);

  return (
    <header className="sticky top-0 z-30 flex items-start justify-between px-[clamp(1.25rem,4vw,4rem)] pt-4">
      <a href="#main" className="rounded-full bg-white px-5 py-2 text-2xl shadow-[0_2px_12px_rgba(16,32,79,0.28)] [font-family:var(--font-day-display)]">
        {site.name}
      </a>
      <div className="flex items-center gap-2">
        <motion.span aria-hidden="true" className="min-w-[6.2rem] rounded-full bg-white px-5 py-2.5 text-center shadow-[0_2px_12px_rgba(16,32,79,0.28)] text-xl font-semibold tabular-nums">
          {time}
        </motion.span>
        <a href="#contact" className="hidden rounded-full bg-[#ffc928] px-5 py-2.5 text-xl font-semibold transition-colors hover:bg-white sm:block">
          Contact
        </a>
      </div>
    </header>
  );
}
