import { ContactSection } from "@/components/sections/contact/contact-section";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { LifecycleSection } from "@/components/sections/lifecycle/lifecycle-section";
import { PlatformSection } from "@/components/sections/platform/platform-section";
import { RecordSection } from "@/components/sections/record/record-section";
import { StrategiesSection } from "@/components/sections/strategies/strategies-section";
import { VerbsSection } from "@/components/sections/verbs/verbs-section";
import { WealthSection } from "@/components/sections/wealth/wealth-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VerbsSection />
      <StrategiesSection />
      <RecordSection />
      <PlatformSection />
      <LifecycleSection />
      <WealthSection />
      <ContactSection />
    </>
  );
}
