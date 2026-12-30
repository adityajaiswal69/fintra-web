"use client";

import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { systemVisuals } from "@/components/visuals";
import { systems } from "@/content/platform";
import { useElementSize } from "@/hooks/use-element-size";
import { cn } from "@/lib/cn";

const LIST_SHARE = 0.36;
const SEGMENTS = 64;

/** How far each row sits from the list's left side, following the panel's arc. */
const arc = (t: number) => Math.sin(Math.PI * t);

/** The panel's left edge: bowed, with a swell that points at the active row. */
function edgePath(width: number, height: number, activeY: number) {
  const base = width * LIST_SHARE;
  const bow = width * 0.045;
  const reach = Math.min(width * 0.075, 104);
  const sigma = height * 0.085;
  let d = "";
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS;
    const y = t * height;
    const swell = Math.exp(-(((y - activeY) / sigma) ** 2)) * reach;
    d += `${i ? "L" : "M"}${(base + bow * arc(t) - swell).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/**
 * Curved product selector. On wide screens the panel's left edge bows and
 * reaches out to the chosen product; on phones it becomes a row of tabs.
 */
export function SystemSelector() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { width, height } = useElementSize(rootRef);
  const reduced = useReducedMotion();

  const share = useSpring(0.5 / systems.length, { stiffness: 170, damping: 19 });
  const edge = useTransform(share, (v) => (width ? edgePath(width, height, v * height) : ""));
  const panel = useTransform(edge, (d) => (d ? `${d}L${width} ${height}V0Z` : ""));

  useEffect(() => {
    const goal = (active + 0.5) / systems.length;
    if (reduced) share.jump(goal);
    else share.set(goal);
  }, [active, reduced, share]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = systems.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const system = systems[active];
  const Visual = systemVisuals[system.id];

  return (
    <div ref={rootRef} className="relative mt-12 lg:mt-20 lg:h-[660px]">
      <svg width={width} height={height} className="absolute inset-0 hidden lg:block" aria-hidden="true">
        <motion.path d={panel} fill="#3f1331" />
        <motion.path d={edge} fill="none" stroke="#ff5436" strokeWidth={3} />
      </svg>

      <div
        role="tablist"
        aria-label="Fintra systems"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto px-[clamp(1.25rem,5vw,5rem)] pb-4 [scrollbar-width:none] lg:absolute lg:inset-y-0 lg:left-0 lg:grid lg:w-[34%] lg:grid-rows-5 lg:gap-0 lg:overflow-visible lg:pb-0 lg:pr-0"
      >
        {systems.map((item, i) => {
          const selected = i === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[i] = node;
              }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls="system-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "min-h-11 shrink-0 whitespace-nowrap rounded-full border px-5 text-left text-lg lg:rounded-none lg:border-0 lg:px-0",
                "lg:text-[clamp(1.6rem,2.7vw,2.7rem)] lg:tracking-[-0.02em] lg:transition-[font-stretch,font-weight,color] lg:duration-300",
                selected
                  ? "border-coral bg-coral font-semibold text-plum lg:bg-transparent lg:text-white lg:[font-stretch:112%]"
                  : "border-plum-line text-rose hover:text-white lg:font-light lg:text-rose/75 lg:[font-stretch:88%]",
              )}
              style={{ "--shift": `${arc((i + 0.5) / systems.length) * 2.4}vw` } as React.CSSProperties}
            >
              <span className="lg:block lg:translate-x-(--shift)">{item.name}</span>
            </button>
          );
        })}
      </div>

      <div
        id="system-panel"
        role="tabpanel"
        aria-labelledby={`tab-${system.id}`}
        tabIndex={0}
        className="bg-plum-lift px-[clamp(1.25rem,5vw,5rem)] py-10 lg:absolute lg:inset-y-0 lg:left-[43%] lg:right-0 lg:bg-transparent lg:py-12 lg:pl-0"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={system.id}
            initial={{ opacity: 0, y: reduced ? 0 : 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -14 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            className="flex h-full flex-col"
          >
            <h3 className="display text-[clamp(1.6rem,2.4vw,2.3rem)]">{system.role}</h3>
            <p className="mt-3 max-w-[56ch] text-xl leading-snug text-rose">{system.summary}</p>
            <div className="my-8 h-[320px] lg:h-auto lg:min-h-0 lg:flex-1">
              <Visual />
            </div>
            <ul className="flex flex-col gap-x-8 gap-y-2 text-base text-white lg:flex-row lg:flex-wrap">
              {system.points.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span className="size-2 rounded-full bg-coral" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
