import { EngravedImage } from "@/components/animations/engraved-image";
import { Heading } from "@/components/animations/heading";

export function WealthSection() {
  return (
    <section id="wealth" className="relative bg-plum">
      <EngravedImage src="/images/banyan.webp" alt="A wide banyan tree at sunset, printed in fine lines" className="h-[70svh] lg:absolute lg:inset-0 lg:h-full" />
      <div className="pointer-events-none relative flex lg:min-h-[min(calc(100svh-4rem),900px)] lg:items-end">
        <div className="gutter w-full bg-coral py-12 text-plum lg:max-w-[620px] lg:px-12">
          <Heading text="Wealth, managed the same way." className="text-[clamp(2rem,3.4vw,3.2rem)]" />
          <p className="mt-5 max-w-[50ch] text-xl leading-snug">
            Alongside our own strategies we manage portfolios. The method doesn&rsquo;t change: written rules, limits set in advance and
            books that balance every evening.
          </p>
        </div>
      </div>
    </section>
  );
}
