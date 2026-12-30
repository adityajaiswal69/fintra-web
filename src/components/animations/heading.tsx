"use client";

import SplitText from "@/components/react-bits/split-text";
import { cn } from "@/lib/cn";

interface HeadingProps {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  onLoad?: boolean;
}

/** Display heading whose words rise out of the baseline once. */
export function Heading({ text, as = "h2", className, onLoad = false }: HeadingProps) {
  return (
    <SplitText
      text={text}
      tag={as}
      splitType="words"
      mask
      effect="rise"
      hoverEffect="lift"
      from={{ yPercent: 115 }}
      to={{ yPercent: 0 }}
      ease="expo.out"
      delay={onLoad ? 90 : 55}
      duration={1.1}
      rootMargin="0px"
      trigger={onLoad ? "load" : "view"}
      textAlign="left"
      className={cn("display", className)}
    />
  );
}
