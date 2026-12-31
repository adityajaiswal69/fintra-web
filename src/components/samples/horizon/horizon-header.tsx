"use client";

import { useEffect, useRef, useState } from "react";
import { systems } from "@/content/platform";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { gutter } from "./type";

const links = [
  { label: "Desk", href: "#desk", note: "The charting screen" },
  { label: "Systems", href: "#systems", note: "What we build" },
  { label: "Life of a trade", href: "#town", note: "Idea to settlement" },
  { label: "Frequency", href: "#frequency", note: "How long we hold" },
  { label: "Portfolios", href: "#portfolios", note: "Wealth management" },
];
const destinations = [
  ...links,
  ...systems.map((system) => ({ label: system.name, href: `#${system.id}`, note: system.role })),
  { label: "Contact", href: "#contact", note: "Write to the desk" },
];

export function HorizonHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [light, setLight] = useState(false);
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const found = destinations.filter((item) => `${item.label} ${item.note}`.toLowerCase().includes(words));

  // Follow the tone of whichever section sits under the header.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setLight((entry.target as HTMLElement).dataset.tone === "light")),
      { rootMargin: "-4% 0px -95% 0px" },
    );
    document.querySelectorAll("[data-tone]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const open = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);

  const go = (href: string) => {
    dialog.current?.close();
    window.location.assign(href);
  };

  return (
    <header
      className={cn(
        gutter,
        "fixed inset-x-0 top-0 z-40 flex h-[72px] items-center gap-5 transition-colors duration-300",
        light ? "bg-white text-[#05070e]" : "bg-[#05070e]/90 text-white",
      )}
      style={{ "--focus": light ? "#2b56ff" : "#ffffff" } as React.CSSProperties}
    >
      <a href="#main" className="flex shrink-0 items-center gap-2.5 text-[1.6rem] font-semibold tracking-[-0.05em]">
        <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
          <path d="M2 25a19 19 0 0 1 28 0" fill="none" stroke={light ? "#2b56ff" : "#7f9bff"} strokeWidth="3" strokeLinecap="round" />
          <path d="M8 10v8M16 4v12M24 8v10" stroke="currentColor" strokeWidth="5" />
          <path d="M16 4v6" stroke="#ff6a3d" strokeWidth="5" />
        </svg>
        {site.name}
      </a>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label="Search this page"
        className={cn(
          "ml-auto flex h-11 min-w-11 items-center justify-center gap-3 rounded-full px-3 transition-colors md:ml-4 md:w-[230px] md:justify-start md:px-4",
          light ? "bg-[#eaf0ff] text-[#3b4a75] hover:bg-[#dbe5ff]" : "bg-white/12 text-[#d3dcf7] hover:bg-white/20",
        )}
      >
        <svg viewBox="0 0 20 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" />
          <path d="M13 13l4.5 4.5" />
        </svg>
        <span className="hidden md:inline">Search</span>
        <kbd className="ml-auto hidden font-sans text-sm md:inline">Ctrl K</kbd>
      </button>
      <nav aria-label="Main" className="ml-2 hidden items-center gap-7 font-medium xl:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="underline-offset-8 hover:underline">
            {link.label}
          </a>
        ))}
      </nav>
      <a
        href="#contact"
        className={cn(
          "shrink-0 rounded-full px-6 py-2.5 font-semibold transition-colors md:ml-auto",
          light ? "bg-[#2b56ff] text-white hover:bg-[#05070e]" : "bg-white text-[#05070e] hover:bg-[#ff6a3d]",
        )}
      >
        Contact
      </a>

      <dialog
        ref={dialog}
        aria-label="Search this page"
        onClose={() => setQuery("")}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="mx-auto mt-[12vh] w-[min(560px,calc(100vw-2rem))] overflow-hidden rounded-[22px] bg-white p-0 text-[#05070e] shadow-2xl backdrop:bg-[#05070e]/70"
        style={{ "--focus": "#2b56ff" } as React.CSSProperties}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (found[0]) go(found[0].href);
          }}
        >
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search for a section or a system"
            placeholder="Find a section or a system"
            className="h-16 w-full border-b border-[#dbe3fa] px-6 text-xl outline-none placeholder:text-[#5f6d95]"
          />
          <ul className="max-h-[50vh] overflow-y-auto p-2">
            {found.map((item) => (
              <li key={item.href}>
                <button type="button" onClick={() => go(item.href)} className="flex w-full items-baseline justify-between gap-4 rounded-xl px-4 py-3 text-left hover:bg-[#eaf0ff] focus-visible:bg-[#eaf0ff] focus-visible:-outline-offset-2">
                  <span className="font-semibold">{item.label}</span>
                  <span className="text-right text-[#4c5a85]">{item.note}</span>
                </button>
              </li>
            ))}
            {found.length === 0 && <li className="px-4 py-6 text-[#4c5a85]">Nothing by that name. Try “risk” or “backtest”.</li>}
          </ul>
        </form>
      </dialog>
    </header>
  );
}
