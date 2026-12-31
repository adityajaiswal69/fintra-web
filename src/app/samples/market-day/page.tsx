import type { Metadata } from "next";
import { Albert_Sans, Gloock } from "next/font/google";
import { CloseSection } from "@/components/samples/market-day/close-section";
import { DayHeader } from "@/components/samples/market-day/day-header";
import { DayProvider } from "@/components/samples/market-day/day-provider";
import { DayScene } from "@/components/samples/market-day/day-scene";
import { EveningSection } from "@/components/samples/market-day/evening-section";
import { FrequencySection } from "@/components/samples/market-day/frequency-section";
import { MorningSection } from "@/components/samples/market-day/morning-section";
import { OpenSection } from "@/components/samples/market-day/open-section";
import { SystemsSection } from "@/components/samples/market-day/systems-section";
import { TomorrowSection } from "@/components/samples/market-day/tomorrow-section";

const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-day-display" });
const body = Albert_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-day-body" });

export const metadata: Metadata = { title: "Fintra | Market day sample", robots: { index: false } };

export default function MarketDayPage() {
  return (
    <div
      data-sample="market-day"
      className={`${display.variable} ${body.variable} text-[#10204f] [font-family:var(--font-day-body)]`}
      style={{ "--focus": "#10204f" } as React.CSSProperties}
    >
      <DayProvider>
        <DayScene />
        <div className="relative z-10">
          <DayHeader />
          <main id="main">
            <MorningSection />
            <OpenSection />
            <FrequencySection />
            <SystemsSection />
            <CloseSection />
            <EveningSection />
            <TomorrowSection />
          </main>
        </div>
      </DayProvider>
    </div>
  );
}
