import { Heading } from "@/components/animations/heading";
import { SystemSelector } from "./system-selector";

export function PlatformSection() {
  return (
    <section id="platform" className="bg-plum py-20 text-white lg:py-32">
      <div className="gutter grid gap-x-12 gap-y-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <Heading text="Five systems, built in-house." className="text-[clamp(2.2rem,4.6vw,4.6rem)]" />
        <p className="max-w-[48ch] text-xl leading-snug text-rose">
          Our tech side makes the products and supports them. Each one does a single job on the path from tick to settled trade.
        </p>
      </div>
      <SystemSelector />
    </section>
  );
}
