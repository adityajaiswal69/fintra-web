"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/logo";
import { navigation, site } from "@/content/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-plum">
      <div className="gutter flex h-16 items-center justify-between">
        <a href="#top" aria-label={`${site.name}, back to top`} onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-lg text-rose lg:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="py-2 transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="rounded-full bg-rose px-5 py-1.5 font-semibold text-plum transition-colors hover:bg-white">
            Contact
          </a>
        </nav>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 flex h-11 items-center px-3 text-lg font-semibold text-white lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={cn("gutter absolute inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-plum pt-8 lg:hidden", open ? "block" : "hidden")}
      >
        {[...navigation, { label: "Contact", href: "#contact" }].map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="display block border-b border-plum-line py-5 text-3xl text-white"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
