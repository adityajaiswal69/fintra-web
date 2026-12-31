"use client";

import { useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import SplitText from "@/components/react-bits/split-text";
import { systems } from "@/content/platform";
import { StackScene } from "./stack-scene";
import { layersGutter, layersTitle } from "./type";

const HERO = 92;
const STEP = 88;
const VIEW = 100;
const TRAVEL = HERO + STEP * systems.length - VIEW;

/** The stack stays put while the page scrolls, and opens at whichever system is being read. */
export function StackStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.5 });
  const focus = useTransform(smooth, (p) => (p * TRAVEL + VIEW / 2 - HERO - STEP / 2) / STEP);

  return (
    <section ref={ref} className="relative lg:grid lg:grid-cols-2">
      <div className="sticky top-16 z-10 flex h-[40svh] items-center justify-center bg-white lg:order-2 lg:h-[calc(100svh-4rem)] lg:bg-transparent">
        <StackScene focus={focus} />
      </div>
      <div className={`${layersGutter} lg:pr-0`}>
        <div className="flex flex-col justify-center pb-16 pt-4 lg:pb-24" style={{ minHeight: `calc(${HERO}svh - 4rem)` }}>
          <SplitText
            tag="h1"
            text="The whole trading stack, in one piece."
            splitType="words"
            effect="rise"
            trigger="load"
            delay={60}
            duration={0.9}
            textAlign="left"
            className={`${layersTitle} max-w-[10ch] pb-[0.08em] text-[clamp(2.8rem,6.1vw,6.25rem)]`}
          />
          <p className="mt-6 max-w-[42ch] text-xl leading-normal">
            Fintra is a medium-frequency trading firm. We run our own strategies, on five systems we build and support ourselves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-xl bg-[#0a3a2c] px-6 py-3.5 text-lg font-medium text-white transition-colors hover:bg-[#d8cbff] hover:text-[#0a3a2c]">
              Talk to us
            </a>
            <a href="#bsbt" className="rounded-xl bg-[#d8cbff] px-6 py-3.5 text-lg font-medium transition-colors hover:bg-[#c4b1ff]">
              Open the stack
            </a>
          </div>
        </div>
        {systems.map((system) => (
          <article key={system.id} id={system.id} className="flex flex-col justify-center max-lg:justify-end max-lg:pb-24" style={{ minHeight: `${STEP}svh` }}>
            <h2 className={`${layersTitle} text-[clamp(2.4rem,4.6vw,4.6rem)]`}>{system.name}</h2>
            <p className="mt-2 text-xl font-medium">{system.role}</p>
            <p className="mt-5 max-w-[42ch] text-xl leading-normal">{system.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {system.points.map((point) => (
                <li key={point} className="rounded-xl bg-[#e4f3ea] px-4 py-2 text-base">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
