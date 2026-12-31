import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { LayersContact } from "@/components/samples/layers/layers-contact";
import { LayersHeader } from "@/components/samples/layers/layers-header";
import { MiddleSection } from "@/components/samples/layers/middle-section";
import { RecordSection } from "@/components/samples/layers/record-section";
import { RingsSection } from "@/components/samples/layers/rings-section";
import { StackStory } from "@/components/samples/layers/stack-story";

const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-layers" });

export const metadata: Metadata = { title: "Fintra | Layers sample", robots: { index: false } };

export default function LayersPage() {
  return (
    <div
      data-sample="layers"
      className={`${onest.variable} bg-white text-[#0a3a2c] [font-family:var(--font-layers)]`}
      style={{ "--focus": "#0a3a2c" } as React.CSSProperties}
    >
      <LayersHeader />
      <main id="main">
        <StackStory />
        <RecordSection />
        <MiddleSection />
        <RingsSection />
        <LayersContact />
      </main>
    </div>
  );
}
