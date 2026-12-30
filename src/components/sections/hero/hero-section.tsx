import { GuillocheField } from "@/components/animations/guilloche-field";
import { Heading } from "@/components/animations/heading";
import { ButtonLink } from "@/components/ui/button-link";

export function HeroSection() {
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden bg-plum text-white">
      {/* Phones: rosette fills the top. Desktop: it bleeds off the right edge. */}
      <div className="absolute inset-x-0 top-0 h-[62%] lg:h-full">
        <GuillocheField center={{ x: 0.69, y: 0.46 }} />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-plum from-40% to-transparent to-75% lg:bg-linear-to-tr lg:from-15% lg:to-55%" />

      <div className="gutter pointer-events-none relative pb-12 pt-[32svh] lg:pb-16">
        <Heading as="h1" onLoad text="We trade on the machines we build." className="max-w-[11ch] text-[clamp(2.9rem,7.4vw,7.5rem)]" />
        <div className="mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[46ch] text-xl leading-snug text-rose">
            Fintra is a medium-frequency trading firm. One side builds and runs strategies. The other builds the terminals, risk
            and back-office systems they run on.
          </p>
          <div className="pointer-events-auto flex flex-wrap gap-3">
            <ButtonLink href="#platform">See the platform</ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
