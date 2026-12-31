import { systems } from "@/content/platform";
import { disclaimer, site } from "@/content/site";
import { HorizonCanvas } from "./horizon-canvas";
import { gutter, title } from "./type";

const reasons = ["Use a system", "Manage a portfolio", "Work with us"];
const write = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

const columns = [
  { name: "Systems", links: systems.map((system) => ({ label: system.name, href: `#${system.id}` })) },
  {
    name: "Firm",
    links: [
      { label: "The desk", href: "#desk" },
      { label: "Life of a trade", href: "#town" },
      { label: "Frequency", href: "#frequency" },
      { label: "Portfolios", href: "#portfolios" },
    ],
  },
  { name: "Write to us", links: reasons.map((reason) => ({ label: reason, href: write(reason) })) },
];

export function HorizonContact() {
  return (
    <div data-tone="dark" className="bg-[#05070e] text-white">
      <section id="contact" className="relative flex min-h-[900px] flex-col overflow-clip lg:h-[100svh] lg:min-h-[760px]">
        <HorizonCanvas edge={0.28} sun={0.24} warmth={1} className="absolute inset-0" />
        <div className={`${gutter} relative mx-auto w-full max-w-[1520px] pt-[clamp(7.5rem,11vw,9.5rem)]`}>
          <h2 className={`${title} max-w-[12ch] text-[clamp(2.9rem,7vw,6.5rem)]`}>What do you want to run?</h2>
          <div className="mt-9 flex flex-wrap gap-3">
            {reasons.map((reason, i) => (
              <a
                key={reason}
                href={write(reason)}
                className={
                  i === 0
                    ? "rounded-full bg-white px-7 py-3.5 text-lg font-semibold text-[#05070e] transition-colors hover:bg-[#ff6a3d]"
                    : "rounded-full border border-white/40 bg-[#05070e]/50 px-7 py-3.5 text-lg font-semibold transition-colors hover:border-white hover:bg-white hover:text-[#05070e]"
                }
              >
                {reason}
              </a>
            ))}
          </div>
          <p className="mt-6 text-lg text-[#d3dcf7]">
            Or write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-white underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>
      </section>
      <footer className={`${gutter} mx-auto max-w-[1520px] pb-32 pt-16`}>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <p className={`${title} col-span-2 text-[clamp(3.5rem,8vw,7.5rem)] lg:col-span-1`}>{site.name}</p>
          {columns.map((column) => (
            <nav key={column.name} aria-label={column.name}>
              <p className="font-semibold">{column.name}</p>
              <ul className="mt-3 text-[#aab6d8]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="inline-block py-1.5 underline-offset-4 hover:text-white hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="mt-16 max-w-[84ch] text-base text-[#93a0c4]">{disclaimer}</p>
      </footer>
    </div>
  );
}
