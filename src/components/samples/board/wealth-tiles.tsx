"use client";

import Image from "next/image";
import HalftoneReveal from "@/components/react-bits/halftone-reveal";
import { BoardTitle } from "./board-title";

export function WealthTiles() {
  return (
    <section id="wealth" className="grid gap-1.5 lg:grid-cols-12">
      <div className="relative h-[340px] overflow-hidden bg-[#ffcc00] lg:col-span-8 lg:h-[620px]">
        <Image src="/images/banyan.webp" alt="A wide banyan tree, printed in large dots" fill sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        <div className="absolute inset-0">
          <HalftoneReveal
            src="/images/banyan.webp"
            mode="mono"
            shape="dot"
            cellSize={13}
            angle={45}
            inkColor="#0f0f0f"
            paperColor="#ffcc00"
            contrast={1.35}
            revealRadius={170}
            clickBurst
          />
        </div>
      </div>
      <div className="flex flex-col justify-between gap-10 bg-white p-[clamp(1.5rem,3vw,3rem)] lg:col-span-4">
        <BoardTitle className="!text-[clamp(3.4rem,5.6vw,6.2rem)]">Wealth takes root slowly.</BoardTitle>
        <p className="max-w-[40ch] text-xl leading-normal">
          We manage portfolios beside our own strategies, by the same method: written rules, limits set in advance and books that
          balance every evening.
        </p>
      </div>
    </section>
  );
}
