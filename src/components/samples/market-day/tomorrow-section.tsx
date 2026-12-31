import { disclaimer, site } from "@/content/site";

export function TomorrowSection() {
  return (
    <section id="contact" data-minutes="1190" className="flex min-h-svh flex-col justify-between gap-16 px-[clamp(1.25rem,4vw,4rem)] pb-24 pt-28 text-white">
      <div>
        <h2 className="max-w-[12ch] text-[clamp(2.9rem,7.6vw,7.75rem)] leading-[0.98] [font-family:var(--font-day-display)]">
          We open again at 09:15.
        </h2>
        <a
          href={`mailto:${site.email}`}
          className="mt-10 inline-block rounded-full bg-[#ffc928] px-7 py-3.5 text-xl font-semibold text-[#10204f] transition-colors hover:bg-white"
        >
          Email {site.email}
        </a>
      </div>
      <footer className="max-w-[70ch] bg-[#0e1540] p-5 text-base">{disclaimer}</footer>
    </section>
  );
}
