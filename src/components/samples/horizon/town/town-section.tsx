"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { lifecycle, systems } from "@/content/platform";
import { cn } from "@/lib/cn";
import { gutter, sectionTitle } from "../type";
import { buildings, Gate, Lot, OrderCube } from "./buildings";
import { points, project, S, Tree } from "./iso";

const LOTS = lifecycle.length;
const PITCH = 8 * 0.866 * S;
const VIEW = { x: -330, y: -72, w: 1250, h: 372 };

/** The road runs in steps: four units along x, then four back along y, once per lot. */
function along(distance: number) {
  const lot = Math.floor(distance / 8);
  const rest = distance - lot * 8;
  return project(lot * 4 + Math.min(rest, 4), 10 - lot * 4 - Math.max(0, rest - 4));
}
const stop = (step: number) => step * 8 + 2;

// Three extra lots each side, so the road leaves the screen on wide monitors.
const road = Array.from({ length: LOTS + 6 }, (_, n): [number, number][] => {
  const k = n - 3;
  return [
    [4 * k, 10 - 4 * k],
    [4 * k + 4, 10 - 4 * k],
  ];
}).flat();

const trees = [
  [-6.6, 19.6, 1],
  [-2.6, 15.7, 0.95],
  [-3.4, 12.6, 1.1],
  [21.4, -7.7, 1],
  [22.6, -8.4, 1.15],
  [21.8, -12.6, 1],
  [0.6, 12, 1.1],
  [2.6, 11.6, 0.9],
  [5.3, 8.6, 1],
  [6.6, 7.7, 1.15],
  [9.6, 3.9, 0.95],
  [10.9, 3.6, 1.1],
  [13.4, 0.4, 1.1],
  [14.7, -0.4, 0.9],
  [17.4, -4.2, 1.1],
  [19.3, -4.3, 0.95],
];

export function TownSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const distance = useMotionValue(stop(0));
  const x = useTransform(distance, (d) => along(d).x);
  const y = useTransform(distance, (d) => along(d).y);

  useEffect(() => {
    const to = stop(step);
    if (reduced) {
      distance.set(to);
      return;
    }
    const run = animate(distance, to, { duration: Math.min(2.4, 0.5 + Math.abs(to - distance.get()) * 0.14), ease: [0.45, 0, 0.2, 1] });
    return () => run.stop();
  }, [step, reduced, distance]);

  useEffect(() => {
    if (!inView || held || reduced) return;
    const id = window.setTimeout(() => setStep((step + 1) % LOTS), 3800);
    return () => window.clearTimeout(id);
  }, [inView, held, reduced, step]);

  const focus = (project(step * 4 + 2, 10 - step * 4 - 2).x - VIEW.x) / VIEW.w;

  return (
    <section id="town" className="mt-[clamp(6rem,10vw,10rem)] bg-[#d3dfff] py-[clamp(5rem,9vw,8.5rem)]">
      <div className={`${gutter} mx-auto max-w-[1520px] text-center`}>
        <h2 className={`${sectionTitle} mx-auto max-w-[17ch]`}>One trade, five stops</h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-xl leading-snug text-[#2c3a66]">Follow the orange box from an idea to a settled entry. Pick any stop to send it there.</p>
      </div>

      <div ref={ref} className="mt-6 overflow-clip [container-type:inline-size]">
        <div
          className="mx-auto w-[1120px] transition-transform duration-1000 ease-[cubic-bezier(.45,0,.2,1)] max-lg:[transform:translateX(calc(50cqw-1120px*var(--focus-x)))] lg:w-full lg:max-w-[1520px] lg:px-6"
          style={{ "--focus-x": focus } as React.CSSProperties}
        >
          <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="w-full overflow-visible" role="img" aria-label="An isometric street with a building for each of the five systems, joined by one road">
            <polyline points={points(...road)} fill="none" stroke="#a3b8f5" strokeWidth="40" strokeLinejoin="round" strokeLinecap="round" transform="translate(0 3)" />
            <polyline points={points(...road)} fill="none" stroke="#f4f7ff" strokeWidth="36" strokeLinejoin="round" strokeLinecap="round" />
            <polyline points={points(...road)} fill="none" stroke="#9db3ff" strokeWidth="2" strokeDasharray="9 9" />
            {lifecycle.map(({ id }, k) => {
              const Building = buildings[id];
              return (
                <g key={id} transform={`translate(${k * PITCH} 0)`} className="cursor-pointer" onClick={() => { setHeld(true); setStep(k); }}>
                  <Lot active={k === step} />
                  <Building />
                </g>
              );
            })}
            <motion.g style={{ x, y }}>
              <OrderCube />
            </motion.g>
            <g transform={`translate(${lifecycle.findIndex(({ id }) => id === "rms") * PITCH} 0)`}>
              <Gate open={lifecycle[step].id === "rms"} />
            </g>
            {trees.map(([tx, ty, size]) => (
              <Tree key={`${tx}-${ty}`} x={tx} y={ty} size={size} />
            ))}
          </svg>
        </div>
      </div>

      <div className={`${gutter} mx-auto max-w-[1520px]`}>
        <ol className="mt-6 grid gap-2 md:grid-cols-5 lg:mt-2">
          {lifecycle.map(({ id, step: text }, k) => {
            const active = k === step;
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => { setHeld(true); setStep(k); }}
                  className={cn("size-full rounded-[20px] px-5 py-4 text-left transition-colors", active ? "bg-[#2b56ff] text-white" : "bg-white hover:bg-[#f0f4ff]")}
                >
                  <span className="block text-xl font-semibold tracking-[-0.02em]">{systems.find((system) => system.id === id)!.name}</span>
                  <span className={cn("mt-1 leading-snug md:block", !active && "hidden")}>{text}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
