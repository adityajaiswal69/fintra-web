import { PressureWord } from "@/components/animations/pressure-word";
import { navigation, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="gutter bg-plum pb-10 text-rose">
      <PressureWord word={site.name} className="text-[27.5vw] leading-[0.9] text-coral" />
      <div className="mt-8 grid gap-8 border-t border-plum-line pt-8 lg:grid-cols-[1fr_auto]">
        <p className="max-w-[68ch] text-base">
          Trading and investing in securities carries market risk, including loss of capital. Nothing on this page is investment
          advice or an offer. Charts and figures inside the product visuals are simulated.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-base">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="py-1 hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
