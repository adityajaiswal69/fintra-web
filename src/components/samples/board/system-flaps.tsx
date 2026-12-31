"use client";

import { useState } from "react";
import { systems } from "@/content/platform";
import { cn } from "@/lib/cn";
import { BoardTitle, boardType } from "./board-title";

const face = "absolute inset-0 flex flex-col justify-between p-6 text-left [backface-visibility:hidden]";

/** Five tiles that flip over like the board above them. */
export function SystemFlaps() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="systems" className="grid gap-1.5">
      <div className="grid gap-x-12 gap-y-5 bg-white p-[clamp(1.5rem,4vw,4rem)] lg:grid-cols-2 lg:items-end">
        <BoardTitle>Five systems. All ours.</BoardTitle>
        <p className="max-w-[46ch] text-xl leading-normal">We make them, trade on them and support them. Turn a tile to see what it does.</p>
      </div>
      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-5">
        {systems.map((system) => {
          const flipped = open === system.id;
          return (
            <button
              key={system.id}
              type="button"
              aria-expanded={flipped}
              onClick={() => setOpen(flipped ? null : system.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(system.id)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
              className="relative h-[300px] [perspective:1100px] sm:last:col-span-2 lg:h-[400px] lg:last:col-span-1"
            >
              <span className={cn("absolute inset-0 block transition-transform duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1)] [transform-style:preserve-3d]", flipped && "[transform:rotateX(180deg)]")}>
                <span className={cn(face, "bg-[#ffcc00]")} aria-hidden={flipped}>
                  <span className={cn(boardType, "text-[clamp(3.4rem,8vw,5rem)] lg:text-[clamp(2.5rem,4vw,5.4rem)]")}>{system.name}</span>
                  <span className="text-lg font-bold">{system.role}</span>
                </span>
                <span className={cn(face, "bg-[#1b1b1b] text-white [transform:rotateX(180deg)]")} aria-hidden={!flipped}>
                  <span className="text-lg leading-snug">{system.summary}</span>
                  <span className="grid gap-1.5 text-base font-bold text-[#ffcc00]">
                    {system.points.map((point) => (
                      <span key={point}>{point}</span>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
