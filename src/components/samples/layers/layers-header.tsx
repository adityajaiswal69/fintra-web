import { site } from "@/content/site";
import { layersGutter } from "./type";

export function LayersHeader() {
  return (
    <header className={`${layersGutter} sticky top-0 z-30 flex h-16 items-center justify-between bg-white`}>
      <a href="#main" className="flex items-center gap-2.5 text-2xl font-semibold tracking-[-0.04em]">
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <path d="M16 15l13 7-13 7-13-7z" fill="#0a3a2c" />
          <path d="M16 9l13 7-13 7-13-7z" fill="#ff9d6c" />
          <path d="M16 3l13 7-13 7-13-7z" fill="#bda8ff" />
        </svg>
        {site.name}
      </a>
      <nav aria-label="Main" className="flex items-center gap-8 text-lg">
        {[
          ["Frequency", "#frequency"],
          ["Wealth", "#wealth"],
        ].map(([label, href]) => (
          <a key={href} href={href} className="hidden underline-offset-4 hover:underline md:block">
            {label}
          </a>
        ))}
        <a href="#contact" className="rounded-xl bg-[#0a3a2c] px-5 py-2 font-medium text-white transition-colors hover:bg-[#d8cbff] hover:text-[#0a3a2c]">
          Contact
        </a>
      </nav>
    </header>
  );
}
