"use client";

import Image from "next/image";
import { useState } from "react";
import OrbitImages from "@/components/react-bits/orbit-images";
import { lifecycle, systems } from "@/content/platform";
import { cn } from "@/lib/cn";

const steps = lifecycle.map(({ id, step }) => {
  const system = systems.find((s) => s.id === id)!;
  return { id, step, name: system.name, image: system.image };
});
const images = steps.map((s) => ({ src: s.image, alt: s.name }));

/** The five systems circling one trade. Picking a disc or a step links the two. */
export function TradeOrbit() {
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <div className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-2 lg:gap-20">
      <div className="mx-auto w-full max-w-[640px]">
        <OrbitImages
          images={images}
          shape="circle"
          baseWidth={640}
          radius={232}
          itemSize={158}
          itemRadius="50%"
          duration={48}
          showPath
          pathColor="#2a0a1f"
          pathWidth={1.5}
          shadow={0}
          depth={0}
          hoverScale={1.08}
          hoverSpeed={0.15}
          responsive
          intro
          onItemClick={(index) => setActive(index)}
          centerContent={
            <div className="w-[38%] text-center">
              <p className="display text-[clamp(1.15rem,2.2vw,2rem)]">{current.name}</p>
            </div>
          }
        />
      </div>

      <ol className="border-t border-plum/25">
        {steps.map((item, i) => (
          <li key={item.id} className="border-b border-plum/25">
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group grid w-full grid-cols-[auto_1fr] items-center gap-5 py-4 text-left"
            >
              <Image
                src={item.image}
                alt=""
                width={64}
                height={64}
                className={cn("size-14 rounded-full transition-transform duration-500 ease-out lg:size-16", i === active && "rotate-90 scale-110")}
              />
              <span>
                <span className={cn("block text-2xl font-semibold transition-colors", i !== active && "text-ink-soft group-hover:text-plum")}>
                  {i + 1}. {item.name}
                </span>
                <span className="block text-lg leading-snug text-ink-soft">{item.step}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
