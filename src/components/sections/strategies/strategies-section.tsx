import { Heading } from "@/components/animations/heading";
import { deskWork } from "@/content/strategies";
import { FrequencyLab } from "./frequency-lab";

export function StrategiesSection() {
  return (
    <section id="strategies" className="gutter bg-white py-20 lg:py-32">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <Heading text="Slow enough to think. Fast enough to trade daily." className="text-[clamp(2.2rem,4.6vw,4.6rem)]" />
        <p className="max-w-[48ch] text-xl leading-snug text-ink-soft">
          Our algo desk trades at medium frequency. Drag the control to see what changes when the same price path is traded faster
          or slower.
        </p>
      </div>

      <FrequencyLab />

      <div className="mt-16 grid gap-x-12 gap-y-9 lg:mt-24 lg:grid-cols-3">
        {deskWork.map((item) => (
          <div key={item.title}>
            <h3 className="display text-2xl">{item.title}</h3>
            <p className="mt-3 max-w-[44ch] text-ink-soft">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
