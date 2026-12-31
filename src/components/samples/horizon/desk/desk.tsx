"use client";

import { useRef, useState } from "react";
import { useTicker } from "@/hooks/use-ticker";
import { cn } from "@/lib/cn";
import type { ChartView } from "./draw-chart";
import { instruments, money, quote, timeframes, TICKS_PER_BAR } from "./market";
import { PriceChart } from "./price-chart";

const overlays: { key: "average" | "bands" | "volume" | "trades"; label: string }[] = [
  { key: "trades", label: "Trades" },
  { key: "average", label: "Average" },
  { key: "bands", label: "Bands" },
  { key: "volume", label: "Volume" },
];

const chip = "h-10 shrink-0 rounded-lg px-3 text-[0.95rem] font-medium transition-colors";
const on = "bg-[#26335f] text-white";
const off = "text-[#aab6d8] hover:bg-[#151c33] hover:text-white";

/** A working charting desk on simulated prices. */
export function Desk() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useTicker(ref, 650, TICKS_PER_BAR * 3);
  const [active, setActive] = useState(instruments[0]);
  const [minutes, setMinutes] = useState(5);
  const [four, setFour] = useState(false);
  const [view, setView] = useState<ChartView>({ candles: true, average: true, bands: false, volume: true, trades: true });

  return (
    <div ref={ref} className="overflow-hidden rounded-[18px] border border-[#2a3558] bg-[#090d1a] text-left shadow-[0_-10px_120px_-10px_rgba(43,86,255,0.55)] sm:rounded-[24px]">
      <div className="flex items-center gap-1 overflow-x-auto border-b border-[#1c2440] px-3 py-2 [scrollbar-width:none]">
        <div role="group" aria-label="Bar length" className="flex gap-1">
          {timeframes.map((frame) => (
            <button key={frame.minutes} type="button" aria-pressed={minutes === frame.minutes} onClick={() => setMinutes(frame.minutes)} className={cn(chip, minutes === frame.minutes ? on : off)}>
              {frame.label}
            </button>
          ))}
        </div>
        <span className="mx-2 h-6 w-px shrink-0 bg-[#2a3558]" />
        <div role="group" aria-label="Chart type" className="flex gap-1">
          {[true, false].map((candles) => (
            <button key={String(candles)} type="button" aria-pressed={view.candles === candles} onClick={() => setView({ ...view, candles })} className={cn(chip, view.candles === candles ? on : off)}>
              {candles ? "Candles" : "Line"}
            </button>
          ))}
        </div>
        <span className="mx-2 h-6 w-px shrink-0 bg-[#2a3558]" />
        <div role="group" aria-label="Show on chart" className="flex gap-1">
          {overlays.map(({ key, label }) => (
            <button key={key} type="button" aria-pressed={view[key]} onClick={() => setView({ ...view, [key]: !view[key] })} className={cn(chip, view[key] ? on : off)}>
              {label}
            </button>
          ))}
        </div>
        <button type="button" aria-pressed={four} onClick={() => setFour(!four)} className={cn(chip, "ml-auto hidden lg:block", four ? on : off)}>
          Four charts
        </button>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_290px]">
        <ul className="flex overflow-x-auto border-b border-[#1c2440] p-2 [scrollbar-width:none] lg:order-2 lg:flex-col lg:border-b-0 lg:border-l">
          {instruments.map((instrument) => {
            const { price, change } = quote(instrument, tick);
            const current = instrument.id === active.id;
            return (
              <li key={instrument.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={current}
                  onClick={() => setActive(instrument)}
                  className={cn("grid w-full grid-cols-[1fr_auto] gap-x-6 rounded-xl px-3 py-2.5 text-left transition-colors", current ? "bg-[#26335f]" : "hover:bg-[#151c33]")}
                >
                  <span className="whitespace-nowrap font-medium text-white">{instrument.name}</span>
                  <span className="text-right tabular-nums text-white">{money(price, instrument.digits)}</span>
                  <span className="hidden text-sm text-[#aab6d8] lg:block">Simulated</span>
                  <span className={cn("col-start-2 text-right text-sm tabular-nums", change >= 0 ? "text-[#4fd9ae]" : "text-[#ff8f83]")}>
                    {change >= 0 ? "+" : "−"}
                    {Math.abs(change).toFixed(2)}%
                  </span>
                </button>
              </li>
            );
          })}
          <li className="mt-auto hidden border-t border-[#1c2440] p-3 text-[0.95rem] leading-snug text-[#aab6d8] lg:block">
            The arrows show a sample rule: white to buy, orange to sell, each time price crosses its average.
          </li>
        </ul>

        <div className={cn("grid h-[400px] lg:h-[560px]", four && "lg:grid-cols-2 lg:grid-rows-2")}>
          {four ? (
            <>
              <div className="size-full lg:hidden">
                <PriceChart key={active.id + minutes} instrument={active} minutes={minutes} tick={tick} view={view} />
              </div>
              {instruments.slice(0, 4).map((instrument) => (
                <div key={instrument.id + minutes} className="hidden min-h-0 min-w-0 border-b border-r border-[#1c2440] lg:block">
                  <PriceChart small instrument={instrument} minutes={minutes} tick={tick} view={view} />
                </div>
              ))}
            </>
          ) : (
            <PriceChart key={active.id + minutes} instrument={active} minutes={minutes} tick={tick} view={view} />
          )}
        </div>
      </div>
    </div>
  );
}
