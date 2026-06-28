'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { FEATURES } from '@/lib/constants';
import { FiShield, FiTrendingUp, FiLayers, FiUsers, FiGrid, FiGlobe, FiAward, FiGift } from 'react-icons/fi';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: FiShield,
  chart: FiTrendingUp,
  stake: FiLayers,
  governance: FiUsers,
  nft: FiGrid,
  crosschain: FiGlobe,
  community: FiAward,
  reward: FiGift,
};

export function FeaturesSection() {
  return (
    <section id="features" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-zumma-purple/5 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Powerful Features"
          subtitle="Everything you need in one comprehensive DeFi ecosystem."
          gradient="purple"
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.08}>
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon] || FiShield;
            return (
              <StaggerItem key={feature.title}>
                <GlassCard className="h-full group relative overflow-hidden" glow="purple">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-zumma-purple/10 to-transparent rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-zumma-purple/20 to-zumma-gold/10 border border-zumma-purple/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-zumma-purple" />
                    </div>
                    <h4 className="font-heading font-semibold text-lg mb-2 text-white group-hover:gradient-text-purple transition-all">
                      {feature.title}
                    </h4>
                    <p className="text-zumma-text-dim text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
