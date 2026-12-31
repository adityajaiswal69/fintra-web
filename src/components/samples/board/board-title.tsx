import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Tall condensed capitals used for every heading on this page. */
export const boardType = "font-black uppercase leading-[0.84] tracking-[-0.01em] [font-family:var(--font-board-display)]";

export function BoardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn(boardType, "text-balance text-[clamp(3.4rem,7vw,7.5rem)]", className)}>{children}</h2>;
}
