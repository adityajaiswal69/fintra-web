"use client";

import { motion } from "motion/react";
import { TimePanel } from "./time-panel";

// Positions on a log scale from one second to one month.
const marks = [
  { at: 0, name: "Second" },
  { at: 27.7, name: "Minute" },
  { at: 55.4, name: "Hour" },
  { at: 77, name: "Day" },
  { at: 100, name: "Month" },
];

export function FrequencySection() {
  return (
    <TimePanel time="11:40" label="Mid-session" title="We hold for minutes, hours or days." side="right" className="bg-white">
      <p>
        That is medium frequency. Fast enough to trade every day, slow enough that the idea matters more than the speed of the
        cable.
      </p>
      <div className="mb-2 mt-9" role="img" aria-label="Holding time from a second to a month, with our range marked from a minute to a few days">
        <div className="relative h-5 rounded-full bg-[#cfe8f4]">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-y-0 left-[27.7%] w-[57%] origin-left rounded-full bg-[#e8553d]"
          />
        </div>
        <div className="relative mt-3 h-7 text-base">
          {marks.map((mark) => (
            <span
              key={mark.name}
              className={mark.name === "Minute" || mark.name === "Day" ? "absolute hidden sm:block" : "absolute"}
              style={{ left: `${mark.at}%`, transform: `translateX(${mark.at === 0 ? 0 : mark.at === 100 ? -100 : -50}%)` }}
            >
              {mark.name}
            </span>
          ))}
        </div>
      </div>
    </TimePanel>
  );
}
