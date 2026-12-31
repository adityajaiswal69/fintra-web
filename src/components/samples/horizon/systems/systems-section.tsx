import type { ReactNode } from "react";
import { systems, type SystemId } from "@/content/platform";
import { cn } from "@/lib/cn";
import { gutter, sectionTitle, title } from "../type";
import { LedgerVisual } from "./ledger-visual";
import { LimitVisual } from "./limit-visual";
import { PlateauVisual } from "./plateau-visual";
import { ReplayVisual } from "./replay-visual";
import { SliceVisual } from "./slice-visual";

const tiles: { id: SystemId; className: string; visual: ReactNode }[] = [
  { id: "bsbt", className: "bg-[#2b56ff] text-white lg:col-span-4 [--focus:#fff]", visual: <ReplayVisual /> },
  { id: "rms", className: "bg-[#dfe8ff] lg:col-span-2", visual: <LimitVisual /> },
  { id: "quant", className: "bg-[#f0f4ff] lg:col-span-2", visual: <PlateauVisual /> },
  { id: "yantra", className: "bg-[#0c1230] text-white lg:col-span-4 [--focus:#fff]", visual: <SliceVisual /> },
  { id: "backoffice", className: "bg-[#ffe4d8] lg:col-span-6 lg:grid-cols-[1fr_1.4fr] lg:!grid-rows-1 lg:items-center", visual: <LedgerVisual /> },
];

export function SystemsSection() {
  return (
    <section id="systems" className={`${gutter} pt-[clamp(5rem,9vw,8.5rem)]`}>
      <div className="mx-auto max-w-[1360px]">
        <h2 className={`${sectionTitle} mx-auto max-w-[16ch] text-center`}>Five systems we built and use ourselves</h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-center text-xl leading-snug text-[#3b4a75]">Each one has a control you can move. Try to break a limit.</p>
        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          {tiles.map(({ id, className, visual }) => {
            const system = systems.find((item) => item.id === id)!;
            return (
              <article key={id} id={id} className={cn("grid min-w-0 scroll-mt-24 grid-rows-[auto_1fr] gap-10 rounded-[28px] p-6 sm:p-9", className)}>
                <div>
                  <h3 className={`${title} text-[clamp(1.9rem,2.6vw,2.5rem)]`}>{system.name}</h3>
                  <p className="mt-1 text-lg font-semibold">{system.role}</p>
                  <p className="mt-3 max-w-[48ch] text-lg leading-snug">{system.summary}</p>
                </div>
                <div className="min-w-0">{visual}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
