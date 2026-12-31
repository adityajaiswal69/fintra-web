import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface TimePanelProps {
  time: string;
  label: string;
  title: string;
  side?: "left" | "right";
  className?: string;
  children: ReactNode;
}

/** A chapter of the day: a solid card that scrolls over the skyline. */
export function TimePanel({ time, label, title, side = "left", className, children }: TimePanelProps) {
  const [h, m] = time.split(":").map(Number);
  return (
    <section data-minutes={h * 60 + m} className="flex min-h-[125svh] items-center px-[clamp(1.25rem,4vw,4rem)] py-24">
      <div className={cn("w-full max-w-[620px] p-[clamp(1.5rem,3.5vw,3.25rem)]", side === "right" && "ml-auto", className)}>
        <p className="flex flex-wrap items-baseline gap-x-4">
          <span className="text-[clamp(3.75rem,8vw,7rem)] leading-[0.95] [font-family:var(--font-day-display)]">{time}</span>
          <span className="text-xl font-semibold">{label}</span>
        </p>
        <h2 className="mt-6 text-balance text-[clamp(1.9rem,3.2vw,2.9rem)] leading-[1.08] [font-family:var(--font-day-display)]">{title}</h2>
        <div className="mt-4 text-xl leading-normal">{children}</div>
      </div>
    </section>
  );
}
