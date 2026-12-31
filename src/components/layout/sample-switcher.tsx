"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { samples } from "@/content/samples";
import { cn } from "@/lib/cn";

/** Review aid for comparing the designs. Remove it from app/layout.tsx once one is chosen. */
export function SampleSwitcher() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Design samples"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full bg-white p-1 font-sans text-base text-[#1a1a1a] shadow-[0_6px_24px_rgba(0,0,0,0.28)]"
    >
      {samples.map((sample) => {
        const current = pathname === sample.href;
        return (
          <Link
            key={sample.href}
            href={sample.href}
            aria-label={sample.name}
            aria-current={current ? "page" : undefined}
            className={cn("flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-2.5 transition-colors", current ? "bg-[#1a1a1a] text-white" : "hover:bg-[#ececec]")}
          >
            <span
              className="size-5 shrink-0 rounded-full border border-black/20"
              style={{ background: `linear-gradient(135deg, ${sample.colors[0]} 50%, ${sample.colors[1]} 50%)` }}
            />
            <span className={cn("whitespace-nowrap pr-1", current ? "max-[400px]:hidden" : "hidden md:inline")}>{sample.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}
