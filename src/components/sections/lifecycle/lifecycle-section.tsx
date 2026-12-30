import { Heading } from "@/components/animations/heading";
import { TradeOrbit } from "./trade-orbit";

export function LifecycleSection() {
  return (
    <section id="lifecycle" className="gutter overflow-hidden bg-mist py-20 lg:py-32">
      <Heading text="One trade passes through all of them." className="max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.6rem)]" />
      <TradeOrbit />
    </section>
  );
}
