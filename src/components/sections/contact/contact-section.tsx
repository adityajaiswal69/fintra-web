import { Heading } from "@/components/animations/heading";
import { ButtonLink } from "@/components/ui/button-link";
import { site } from "@/content/site";

const reasons = [
  { title: "Use the platform", body: "Run your desk on BSBT, Yantra, the Quant Terminal, RMS or Backoffice." },
  { title: "Manage a portfolio", body: "Ask how we would run it, and what limits we would set." },
  { title: "Get support", body: "Already on a Fintra system? Ask about setup, a change or something that broke." },
];

export function ContactSection() {
  return (
    <section id="contact" className="gutter bg-plum py-20 text-white lg:py-32">
      <Heading text="Bring us a market problem." className="max-w-[13ch] text-[clamp(2.6rem,6.6vw,6.6rem)]" />
      <div className="mt-12 grid gap-x-12 gap-y-9 lg:mt-16 lg:grid-cols-3">
        {reasons.map((reason) => (
          <div key={reason.title}>
            <h3 className="text-2xl font-semibold">{reason.title}</h3>
            <p className="mt-2 max-w-[40ch] text-rose">{reason.body}</p>
          </div>
        ))}
      </div>
      <div className="mt-12">
        <ButtonLink href={`mailto:${site.email}`}>Email {site.email}</ButtonLink>
      </div>
    </section>
  );
}
