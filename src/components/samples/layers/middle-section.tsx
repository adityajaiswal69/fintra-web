"use client";

import { motion } from "motion/react";
import { layersGutter, layersTitle } from "./type";

// Log scale, one second to one month.
const scale = [
  { at: 0, name: "Second" },
  { at: 27.7, name: "Minute" },
  { at: 55.4, name: "Hour" },
  { at: 77, name: "Day" },
  { at: 100, name: "Month" },
];
const bars = [
  { name: "High", from: 0, to: 22, face: "#e4f3ea" },
  { name: "Fintra, medium", from: 27.7, to: 84, face: "#d8cbff" },
  { name: "Low", from: 78, to: 100, face: "#e4f3ea" },
];

export function MiddleSection() {
  return (
    <section id="frequency" className={`${layersGutter} py-[clamp(5rem,10vw,10rem)]`}>
      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2 lg:items-end">
        <h2 className={`${layersTitle} text-[clamp(2.4rem,5vw,5rem)]`}>We work in the middle, on purpose.</h2>
        <p className="max-w-[48ch] text-xl leading-normal">
          Hold for less than a second and the race goes to the shortest cable. Hold for months and you get a handful of decisions a
          year. Between them, a good rule can prove itself every day.
        </p>
      </div>
      <div className="mt-16" role="img" aria-label="How long positions are held, from a second to a month. Fintra covers roughly a minute to a few days.">
        <motion.div initial="closed" whileInView="open" viewport={{ once: true, amount: 0.4 }} className="grid gap-3">
          {bars.map((bar, i) => (
            <div key={bar.name} className="relative h-[clamp(4rem,7vw,6.5rem)]">
              <motion.div
                variants={{ closed: { clipPath: "inset(0 100% 0 0 round 20px)" }, open: { clipPath: "inset(0 0% 0 0 round 20px)" } }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                className="absolute inset-y-0"
                style={{ left: `${bar.from}%`, width: `${bar.to - bar.from}%`, backgroundColor: bar.face }}
              />
              <span
                className="absolute inset-y-0 flex items-center px-[clamp(0.75rem,1.6vw,1.75rem)] text-[clamp(1rem,1.7vw,1.6rem)] font-medium leading-tight"
                style={i === 2 ? { right: 0, textAlign: "right" } : { left: `${bar.from}%` }}
              >
                {bar.name}
                <span className="hidden whitespace-pre sm:inline"> frequency</span>
              </span>
            </div>
          ))}
        </motion.div>
        <div className="relative mt-5 h-7 text-base sm:text-lg">
          {scale.map((mark) => (
            <span key={mark.name} className="absolute" style={{ left: `${mark.at}%`, transform: `translateX(${mark.at === 0 ? 0 : mark.at === 100 ? -100 : -50}%)` }}>
              {mark.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
