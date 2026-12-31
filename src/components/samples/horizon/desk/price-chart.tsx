"use client";

import { useEffect, useRef, useState } from "react";
import { useElementSize } from "@/hooks/use-element-size";
import { drawChart, AXIS, PAD, type ChartView } from "./draw-chart";
import { bars, money, type Instrument } from "./market";

interface PriceChartProps {
  instrument: Instrument;
  minutes: number;
  tick: number;
  view: ChartView;
  small?: boolean;
}

/** Simulated price chart. Hover to read a bar, drag sideways or use the arrow keys to go back in time. */
export function PriceChart({ instrument, minutes, tick, view, small }: PriceChartProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; skip: number } | null>(null);
  const { width, height } = useElementSize(box);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const [skip, setSkip] = useState(0);

  const visible = Math.max(24, Math.round((width - AXIS) / (small ? 8 : 11)));
  const maxSkip = Math.max(0, Math.floor(7000 / minutes) - visible - PAD);
  const back = Math.min(skip, maxSkip);
  const list = bars(instrument, minutes, tick, visible + PAD, back);
  const step = (width - AXIS) / visible;
  const index = pointer ? Math.min(visible - 1, Math.max(0, Math.floor(pointer.x / step))) : visible - 1;
  const read = list[Math.min(list.length - 1, index + PAD)];
  const move = (by: number) => setSkip(Math.min(maxSkip, Math.max(0, back + by)));

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || !width || !height) return;
    const ratio = Math.min(window.devicePixelRatio, 2);
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawChart({ ctx, width, height, list, view, digits: instrument.digits, pointer, small });
  });

  return (
    <div
      ref={box}
      role="group"
      tabIndex={0}
      aria-label={`${instrument.name}, simulated price chart. Left and right arrow keys move through time.`}
      className="relative size-full cursor-crosshair touch-pan-y select-none -outline-offset-2"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? 5 : -5);
      }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, skip: back };
      }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const scale = rect.width / width || 1;
        setPointer({ x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale });
        if (drag.current) setSkip(Math.min(maxSkip, Math.max(0, Math.round(drag.current.skip + (event.clientX - drag.current.x) / step))));
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => {
        drag.current = null;
        setPointer(null);
      }}
      onPointerLeave={() => setPointer(null)}
    >
      <canvas ref={canvas} className="absolute inset-0 size-full" />
      <p className="pointer-events-none absolute left-3 top-2 flex flex-wrap gap-x-3 text-sm tabular-nums text-[#c3cdec]">
        <span className="font-semibold text-white">{instrument.name}</span>
        {!small && width > 0 && read && (
          <>
            <span>Open {money(read.o, instrument.digits)}</span>
            <span className="hidden sm:inline">High {money(read.h, instrument.digits)}</span>
            <span className="hidden sm:inline">Low {money(read.l, instrument.digits)}</span>
            <span className={read.c >= read.o ? "text-[#2fc79a]" : "text-[#ff7a6c]"}>Close {money(read.c, instrument.digits)}</span>
          </>
        )}
      </p>
      {back > 0 && (
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => setSkip(0)}
          className="absolute bottom-10 right-[88px] rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#05070e] hover:bg-[#ff6a3d]"
        >
          Back to now
        </button>
      )}
    </div>
  );
}
