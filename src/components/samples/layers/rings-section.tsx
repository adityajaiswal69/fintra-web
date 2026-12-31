"use client";

import { motion, useReducedMotion } from "motion/react";
import { noise } from "@/lib/random";
import { layersGutter, layersTitle } from "./type";

const RINGS = 20;

/** Tree rings: each follows the one inside it, with small bumps of its own. */
const paths = (() => {
  const steps = 120;
  const radius = new Array<number>(steps).fill(10);
  return Array.from({ length: RINGS }, (_, ring) => {
    const growth = 7 + noise(ring, 31) * 9;
    let d = "";
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const uneven = 1 + 0.3 * Math.sin(t + 0.6) + 0.16 * Math.sin(2 * t + ring * 0.4) + 0.1 * Math.sin(5 * t + ring * 1.7);
      radius[i] += growth * uneven;
      d += `${i ? "L" : "M"}${(270 + radius[i] * Math.cos(t)).toFixed(1)} ${(270 + radius[i] * Math.sin(t)).toFixed(1)}`;
    }
    return `${d}Z`;
  });
})();

export function RingsSection() {
  const reduced = useReducedMotion();
  return (
    <section id="wealth" className={`${layersGutter} grid items-center gap-x-20 gap-y-10 overflow-hidden rounded-[clamp(28px,4vw,64px)] bg-[#c9ead6] py-[clamp(3rem,6vw,6rem)] lg:grid-cols-[1.1fr_1fr]`}>
      <svg viewBox="0 0 540 540" className="mx-auto w-full max-w-[640px] overflow-visible" role="img" aria-label="Twenty tree rings, one drawn after another">
        {paths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke="#0a3a2c"
            strokeWidth={i % 5 === 4 ? 4.5 : 2.2}
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ pathLength: { duration: 1.3, delay: i * 0.09, ease: "easeInOut" }, opacity: { duration: 0.1, delay: i * 0.09 } }}
          />
        ))}
        <circle cx={270} cy={270} r={8} fill="#e2703a" />
      </svg>
      <div>
        <h2 className={`${layersTitle} text-[clamp(2.4rem,5vw,5rem)]`}>Wealth is added a ring at a time.</h2>
        <p className="mt-6 max-w-[44ch] text-xl leading-normal">
          Beside our own strategies we manage portfolios, using the same method: written rules, limits set in advance and books that
          balance every evening.
        </p>
      </div>
    </section>
  );
}
