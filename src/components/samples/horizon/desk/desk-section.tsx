"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { gutter, sectionTitle } from "../type";
import { Desk } from "./desk";

export function DeskSection() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);

  return (
    <section id="desk" data-tone="dark" className={`${gutter} relative overflow-x-clip bg-[#05070e] pb-[clamp(7rem,12vw,11rem)] pt-[clamp(4rem,8vw,8rem)] text-white`}>
      <div className="mx-auto max-w-[1360px]">
        <div className="mx-auto max-w-[900px] text-center">
          <h2 className={sectionTitle}>The whole desk, on one screen</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-xl leading-snug text-[#c3cdec]">
            Pick an instrument, change the bars, drag the chart back in time. Prices here are simulated; the way of working is ours.
          </p>
        </div>
        <div ref={ref} className="mt-12 [perspective:1600px]">
          <motion.div style={reduced ? undefined : { scale, rotateX, transformOrigin: "50% 0%" }}>
            <Desk />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
