"use client";

import { useMemo, useRef, useState } from "react";
import { zones } from "@/content/strategies";
import { useElementSize } from "@/hooks/use-element-size";
import { cn } from "@/lib/cn";
import { pricePath } from "@/lib/random";

const PRICE = pricePath(480, 33);
const SECOND = 1;
const MONTH = 60 * 60 * 24 * 30;

/** Slider position to holding time, on a log scale from one second to a month. */
function holding(position: number) {
  const seconds = SECOND * Math.pow(MONTH / SECOND, position / 100);
  const units: [number, string][] = [
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
    [1, "second"],
  ];
  const [size, unit] = units.find(([s]) => seconds >= s * 0.95) ?? units[3];
  const amount = Math.max(1, Math.round(seconds / size));
  return `about ${amount} ${unit}${amount === 1 ? "" : "s"}`;
}

export function FrequencyLab() {
  const [position, setPosition] = useState(50);
  const chartRef = useRef<HTMLDivElement>(null);
  const { width, height } = useElementSize(chartRef);
  const zone = zones.find((z) => position <= z.until) ?? zones[zones.length - 1];

  const step = Math.round(5 * Math.pow(26, position / 100));

  const chart = useMemo(() => {
    if (!width || !height) return null;
    const pad = 22;
    const x = (i: number) => (i / (PRICE.length - 1)) * width;
    const y = (v: number) => height - pad - v * (height - pad * 2);
    const line = PRICE.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
    const legs = [];
    for (let i = 0; i < PRICE.length - 1; i += step) {
      const end = Math.min(PRICE.length - 1, i + step);
      legs.push({ x1: x(i), y1: y(PRICE[i]), x2: x(end), y2: y(PRICE[end]), up: PRICE[end] >= PRICE[i] });
    }
    return { line, legs };
  }, [width, height, step]);

  const track = `linear-gradient(to right, #f7c1ca 0 ${zones[0].until}%, #2a0a1f ${zones[0].until}% ${zones[1].until}%, #f7c1ca ${zones[1].until}% 100%)`;

  return (
    <div className="mt-12 lg:mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <p className="display text-[clamp(1.6rem,3vw,2.6rem)]" aria-live="polite">
          {zone.name}
        </p>
        <p className="data text-xl text-ink-soft">Each position held {holding(position)}</p>
      </div>

      <div ref={chartRef} className="mt-4 h-[clamp(260px,40vw,460px)] overflow-hidden bg-mist">
        {chart && (
          <svg width={width} height={height} role="img" aria-label={`Simulated price path traded in ${chart.legs.length} positions`}>
            <path d={chart.line} fill="none" stroke="#d9a9bd" strokeWidth={1.5} strokeLinejoin="round" />
            {chart.legs.map((leg, i) => (
              <g key={i} stroke={leg.up ? "#0c7f6b" : "#e23d20"} fill={leg.up ? "#0c7f6b" : "#e23d20"}>
                <line x1={leg.x1} y1={leg.y1} x2={leg.x2} y2={leg.y2} strokeWidth={step > 12 ? 3 : 1.75} strokeLinecap="round" />
                <circle cx={leg.x1} cy={leg.y1} r={step > 12 ? 5.5 : 2.5} stroke="none" />
              </g>
            ))}
          </svg>
        )}
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Holding time"
        aria-valuetext={`${zone.name}, held ${holding(position)}`}
        className="range mt-5 block"
        style={{ "--range-track": track } as React.CSSProperties}
      />

      <div className="flex gap-1">
        {zones.map((z, i) => (
          <button
            key={z.id}
            type="button"
            onClick={() => setPosition(z.jump)}
            aria-pressed={z.id === zone.id}
            className={cn("min-h-11 text-left text-base transition-colors sm:text-lg", z.id === zone.id ? "font-semibold text-plum" : "text-ink-soft hover:text-plum")}
            style={{ width: `${z.until - (zones[i - 1]?.until ?? 0)}%` }}
          >
            {z.name}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-col justify-between gap-x-10 gap-y-3 lg:flex-row">
        <p className="min-h-[4.5rem] max-w-[58ch] text-xl leading-snug lg:min-h-0">{zone.note}</p>
        <p className="shrink-0 text-base text-ink-soft">
          <span className="font-semibold text-up">Green</span> rose while held, <span className="font-semibold text-[#c7321a]">red</span> fell. Simulated prices.
        </p>
      </div>
    </div>
  );
}
