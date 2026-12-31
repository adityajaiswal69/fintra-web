import SplitText from "@/components/react-bits/split-text";
import { site } from "@/content/site";
import { HorizonCanvas } from "./horizon-canvas";
import { gutter, title } from "./type";

export function HorizonHero() {
  return (
    <section data-tone="dark" className="relative h-[100svh] min-h-[640px] overflow-clip bg-[#05070e] text-white">
      <HorizonCanvas className="absolute inset-0" />
      <div className={`${gutter} relative flex flex-col items-center pt-[clamp(7rem,17svh,10.5rem)] text-center`}>
        <SplitText
          tag="h1"
          text="Rules do the trading here"
          splitType="words"
          effect="rise"
          trigger="load"
          mask
          delay={70}
          duration={1}
          className={`${title} text-[clamp(2.9rem,7.2vw,6.75rem)]`}
        />
        <p className="mt-5 max-w-[44ch] text-[clamp(1.1rem,1.5vw,1.4rem)] leading-snug text-[#d3dcf7]">
          {site.name} is a medium-frequency trading firm. We write the strategies, and we build the systems that run them.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#desk" className="rounded-full bg-white px-7 py-3.5 font-semibold text-[#05070e] transition-colors hover:bg-[#ff6a3d]">
            Try the desk
          </a>
          <a href="#contact" className="rounded-full border border-white/40 bg-[#05070e]/50 px-7 py-3.5 font-semibold transition-colors hover:border-white hover:bg-white hover:text-[#05070e]">
            Talk to us
          </a>
        </div>
      </div>
    </section>
  );
}
