"use client";

import SplitText from "@/components/react-bits/split-text";
import { boardType } from "./board-title";
import { FlapBoard } from "./flap-board";

export function BoardHero() {
  return (
    <section className="relative flex flex-col justify-between lg:min-h-[calc(100svh-4rem)]">
      <h1 className="px-[clamp(1.25rem,5vw,5rem)] pt-[clamp(1.5rem,2.4vw,3rem)]" aria-label="We build it. We trade on it.">
        {["We build it.", "We trade on it."].map((line, i) => (
          <SplitText
            key={line}
            tag="span"
            text={line}
            splitType="chars"
            effect="flip"
            trigger="load"
            hoverEffect="wave"
            delay={28 + i * 6}
            duration={0.7}
            textAlign="left"
            className={`${boardType} !block whitespace-nowrap text-[15.2vw] lg:text-[14.4vw]`}
          />
        ))}
      </h1>
      <p className="px-[clamp(1.25rem,5vw,5rem)] py-6 text-xl font-medium leading-snug lg:absolute lg:right-0 lg:top-[3vw] lg:max-w-[27vw] lg:py-0 lg:pl-0 lg:text-[clamp(1.1rem,1.5vw,1.7rem)]">
        Fintra runs medium-frequency strategies on five systems of its own. This is what each of them does in a trading day.
      </p>
      <div className="lg:mt-6">
        <FlapBoard />
      </div>
    </section>
  );
}
