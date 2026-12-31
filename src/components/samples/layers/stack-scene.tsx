"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { systems, type SystemId } from "@/content/platform";
import { PlateArt } from "./plate-art";

const looks: Record<SystemId, { face: string; edge: string }> = {
  bsbt: { face: "#d8cbff", edge: "#a48de8" },
  yantra: { face: "#0a3a2c", edge: "#04211a" },
  quant: { face: "#f3f7f4", edge: "#bccdc3" },
  rms: { face: "#ff9d6c", edge: "#d96f3c" },
  backoffice: { face: "#c9ead6", edge: "#8fc4a4" },
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** `focus` is the plate in view as a decimal; below zero the stack is closed. */
function Plate({ index, id, focus }: { index: number; id: SystemId; focus: MotionValue<number> }) {
  const transform = useTransform(focus, (f) => {
    const open = clamp(f + 1);
    // Plates above the active one rise and those below sink, which leaves it in the clear.
    const part = Math.max(-1, Math.min(1, f - index)) * open * 0.2;
    const lift = (2 - index) * (0.1 + open * 0.07) + part;
    return `translateZ(calc(var(--s) * ${lift.toFixed(3)}))`;
  });
  const opacity = useTransform(focus, (f) => 1 - (index < f ? 0.78 : 0.55) * clamp(f + 0.9) * clamp(Math.abs(f - index)));
  const { face, edge } = looks[id];

  return (
    <motion.div
      style={{
        transform,
        opacity,
        backgroundColor: face,
        // Stepped shadows along the plate's own axes read as its thickness.
        boxShadow: Array.from({ length: 7 }, (_, i) => `${-(i + 1)}px ${i + 1}px 0 ${edge}`).join(", "),
      }}
      className="absolute inset-0 rounded-[9%]"
    >
      <PlateArt id={id} />
    </motion.div>
  );
}

export function StackScene({ focus }: { focus: MotionValue<number> }) {
  return (
    <div
      role="img"
      aria-label="Five plates in a stack, one for each Fintra system"
      className="relative size-(--s) [--s:min(52vw,21svh)] [transform-style:preserve-3d] lg:[--s:min(29vw,46svh)]"
      style={{ transform: "rotateX(56deg) rotateZ(-45deg)" }}
    >
      {/* Painted bottom to top. */}
      {systems
        .map((system, index) => <Plate key={system.id} index={index} id={system.id} focus={focus} />)
        .reverse()}
    </div>
  );
}
