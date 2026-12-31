import { disclaimer, site } from "@/content/site";
import { boardType } from "./board-title";

export function BoardContact() {
  return (
    <section id="contact" className="bg-[#0f0f0f] px-[clamp(1.25rem,5vw,5rem)] pb-24 pt-[clamp(3rem,7vw,7rem)] text-white">
      <h2 className={`${boardType} text-[clamp(4.5rem,15.2vw,18rem)] text-[#ffcc00]`}>Talk to the desk.</h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="max-w-[44ch] text-xl leading-normal">Use the platform, ask about a portfolio, or get help with a system you already run.</p>
          <a href={`mailto:${site.email}`} className="mt-7 inline-block bg-[#ffcc00] px-7 py-4 text-xl font-extrabold text-[#0f0f0f] transition-colors hover:bg-white">
            Email {site.email}
          </a>
        </div>
        <p className="max-w-[62ch] text-base text-[#cfcfcf]">{disclaimer}</p>
      </div>
    </section>
  );
}
