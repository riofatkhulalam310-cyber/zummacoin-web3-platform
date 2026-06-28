'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { FiLock, FiFileText, FiCheckCircle } from 'react-icons/fi';

const securityFeatures = [
  'Multi-signature Treasury Wallet',
  'Timelock Smart Contracts',
  'Anti-Whale Transaction Limits',
  'Liquidity Locked for 5 Years',
  'Ownership Renounced',
  'Regular Third-party Audits',
];

export function SecuritySection() {
  return (
    <section id="security" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-zumma-green/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Bank-Grade Security"
          subtitle="Your funds are protected by industry-leading security measures and battle-tested smart contracts."
          gradient="main"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <GlassCard padding="p-8" glow="green" className="border-zumma-green/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zumma-green/20 to-emerald-500/20 flex items-center justify-center">
                  <FiLock className="w-8 h-8 text-zumma-green" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-2xl">CertiK Audited</h3>
                  <p className="text-zumma-green font-medium">Score: 98/100</p>
                </div>
              </div>
              <p className="text-zumma-text-dim mb-8 leading-relaxed">
                Our smart contracts have undergone rigorous manual review and formal verification by CertiK, the premier blockchain security firm. No critical or major vulnerabilities were found.
              </p>
              <div className="flex gap-4">
                <GlowButton variant="green" className="flex-1">
                  View Audit Report
                </GlowButton>
                <GlowButton variant="outline" className="flex-1 border-zumma-green/50 hover:bg-zumma-green/10 text-zumma-green">
                  Bug Bounty
                </GlowButton>
              </div>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <h3 className="font-heading font-bold text-2xl mb-6">Security Infrastructure</h3>
            <StaggerContainer className="space-y-4" stagger={0.1}>
              {securityFeatures.map((feature) => (
                <StaggerItem key={feature}>
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-zumma-card border border-zumma-border/50">
                    <FiCheckCircle className="w-5 h-5 text-zumma-green flex-shrink-0" />
                    <span className="font-medium text-zumma-text">{feature}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
