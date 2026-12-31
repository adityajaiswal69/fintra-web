import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { DeskSection } from "@/components/samples/horizon/desk/desk-section";
import { FrequencySection } from "@/components/samples/horizon/frequency-section";
import { HorizonContact } from "@/components/samples/horizon/horizon-contact";
import { HorizonHeader } from "@/components/samples/horizon/horizon-header";
import { HorizonHero } from "@/components/samples/horizon/horizon-hero";
import { PortfolioSection } from "@/components/samples/horizon/portfolio-section";
import { SystemsSection } from "@/components/samples/horizon/systems/systems-section";
import { TownSection } from "@/components/samples/horizon/town/town-section";

const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-horizon" });

export const metadata: Metadata = { title: "Fintra | Horizon sample", robots: { index: false } };
export const viewport: Viewport = { themeColor: "#05070e" };

export default function HorizonPage() {
  return (
    <div data-sample="horizon" className={`${hanken.variable} bg-[#05070e] text-[#05070e] [font-family:var(--font-horizon)]`} style={{ "--focus": "#2b56ff" } as React.CSSProperties}>
      <HorizonHeader />
      <main id="main">
        <HorizonHero />
        <DeskSection />
        <div data-tone="light" className="relative -mt-12 overflow-clip rounded-[clamp(28px,4vw,56px)] bg-white">
          <SystemsSection />
          <TownSection />
          <FrequencySection />
          <PortfolioSection />
        </div>
        <HorizonContact />
      </main>
    </div>
  );
}
