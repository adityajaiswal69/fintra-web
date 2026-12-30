"use client";

import type { ReactNode } from "react";
import Magnet from "@/components/react-bits/magnet";
import { cn } from "@/lib/cn";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}

export function ButtonLink({ href, children, variant = "solid" }: ButtonLinkProps) {
  return (
    <Magnet padding={36} magnetStrength={5}>
      <a
        href={href}
        className={cn(
          "inline-flex min-h-13 items-center rounded-full px-7 text-lg font-semibold transition-colors duration-200",
          variant === "solid" && "bg-coral text-plum hover:bg-white",
          variant === "outline" && "border border-rose/50 bg-plum/60 text-white hover:border-white hover:bg-white hover:text-plum",
        )}
      >
        {children}
      </a>
    </Magnet>
  );
}
