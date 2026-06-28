import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { VisionSection } from '@/components/sections/VisionSection';
import { TokenomicsSection } from '@/components/sections/TokenomicsSection';
import { RoadmapSection } from '@/components/sections/RoadmapSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { HowToBuySection } from '@/components/sections/HowToBuySection';
import { EcosystemSection } from '@/components/sections/EcosystemSection';
import { CommunitySection } from '@/components/sections/CommunitySection';
import { FAQSection } from '@/components/sections/FAQSection';
import { PartnersSection } from '@/components/sections/PartnersSection';
import { SecuritySection } from '@/components/sections/SecuritySection';
import { LiveStatsSection } from '@/components/sections/LiveStatsSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';
import { AnimatedCursor } from '@/components/animations/AnimatedCursor';

export default function Home() {
  return (
    <>
      <AnimatedCursor />
      <HeroSection />
      <LiveStatsSection />
      <AboutSection />
      <VisionSection />
      <FeaturesSection />
      <TokenomicsSection />
      <EcosystemSection />
      <HowToBuySection />
      <SecuritySection />
      <RoadmapSection />
      <CommunitySection />
      <PartnersSection />
      <FAQSection />
      <NewsletterSection />
    </>
  );
}
