import { site } from "@/content/site";
import { boardType } from "./board-title";

const links = [
  { label: "Desk", href: "#desk" },
  { label: "Systems", href: "#systems" },
  { label: "Wealth", href: "#wealth" },
  { label: "Contact", href: "#contact" },
];

export function BoardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-stretch justify-between border-b-6 border-[#0f0f0f] bg-[#ffcc00]">
      <a href="#main" className={`${boardType} flex items-center bg-[#0f0f0f] px-[clamp(1.25rem,3vw,3rem)] text-4xl text-[#ffcc00]`}>
        {site.name}
      </a>
      <nav aria-label="Main" className="flex items-stretch text-lg font-bold">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden items-center border-l-6 border-[#0f0f0f] px-[clamp(1.25rem,2.4vw,2.5rem)] transition-colors last:flex hover:bg-white sm:flex"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
