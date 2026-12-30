"use client";

import Image from "next/image";
import HalftoneReveal from "@/components/react-bits/halftone-reveal";
import { cn } from "@/lib/cn";

interface EngravedImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Prints an image as halftone and clears it to full colour under the pointer.
 * The plain image sits underneath, so it still shows if WebGL is unavailable.
 */
export function EngravedImage({ src, alt, className }: EngravedImageProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0">
        <HalftoneReveal
          src={src}
          fit="cover"
          mode="duotone"
          shape="line"
          angle={24}
          cellSize={8}
          inkColor="#2a0a1f"
          accentColor="#ff5436"
          paperColor="#f7c1ca"
          revealRadius={190}
          linger={1.4}
          wander
          clickBurst
        />
      </div>
    </div>
  );
}
