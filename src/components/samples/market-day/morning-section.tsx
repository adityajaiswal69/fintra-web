import SplitText from "@/components/react-bits/split-text";

export function MorningSection() {
  return (
    <section data-minutes="530" className="-mt-[4.5rem] flex min-h-svh flex-col justify-between gap-16 px-[clamp(1.25rem,4vw,4rem)] pb-24 pt-[clamp(6rem,15svh,9rem)]">
      <SplitText
        tag="h1"
        text="From the first tick to the final ledger."
        splitType="words"
        effect="blur"
        trigger="load"
        delay={80}
        duration={1}
        textAlign="left"
        className="max-w-[11ch] text-[clamp(2.9rem,7.6vw,7.75rem)] leading-[0.98] [font-family:var(--font-day-display)]"
      />
      <div className="flex flex-col gap-6 text-white lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[44ch] bg-[#10204f] p-5 text-xl leading-snug sm:text-2xl lg:bg-transparent lg:p-0">
          Fintra is a medium-frequency trading firm that builds its own systems. Scroll through one day at the desk.
        </p>
        <a href="#contact" className="self-start rounded-full bg-[#ffc928] px-7 py-3.5 text-xl font-semibold text-[#10204f] transition-colors hover:bg-white">
          Talk to us
        </a>
      </div>
    </section>
  );
}
