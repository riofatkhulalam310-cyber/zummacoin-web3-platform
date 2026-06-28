'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { SITE_CONFIG } from '@/lib/constants';
import { FiShield, FiZap, FiGlobe, FiUsers } from 'react-icons/fi';

const highlights = [
  { icon: FiShield, title: 'Secure & Audited', description: 'Smart contracts audited by CertiK with multi-sig treasury protection.' },
  { icon: FiZap, title: 'Lightning Fast', description: 'Built on BNB Smart Chain for instant transactions with minimal fees.' },
  { icon: FiGlobe, title: 'Global Reach', description: 'Connecting DeFi enthusiasts worldwide with cross-chain interoperability.' },
  { icon: FiUsers, title: 'Community First', description: 'Governed by the community through DAO voting and transparent operations.' },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zumma-purple/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="About ZummaCoin"
          subtitle="Redefining the boundaries of decentralized finance with cutting-edge technology and community-driven innovation."
          gradient="main"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <h3 className="text-2xl font-heading font-bold text-white">
                Born from the vision of a{' '}
                <span className="gradient-text-purple">decentralized future</span>
              </h3>
              <p className="text-zumma-text-dim leading-relaxed">
                {SITE_CONFIG.name} was created with a singular mission: to democratize access to financial services
                through blockchain technology. Our team of experienced developers, security experts, and DeFi
                innovators has built a comprehensive ecosystem that empowers users to take control of their
                financial destiny.
              </p>
              <p className="text-zumma-text-dim leading-relaxed">
                With deflationary tokenomics, high-yield staking, exclusive NFTs, and community governance,
                ZummaCoin is more than just a token — it&apos;s an entire financial ecosystem designed to grow
                and evolve with its community.
              </p>
              <div className="flex gap-4 pt-2">
                <div className="glass-card px-4 py-3 text-center">
                  <p className="font-heading font-bold text-xl gradient-text-gold">50K+</p>
                  <p className="text-zumma-text-muted text-xs uppercase">Holders</p>
                </div>
                <div className="glass-card px-4 py-3 text-center">
                  <p className="font-heading font-bold text-xl gradient-text-gold">$2.3M</p>
                  <p className="text-zumma-text-muted text-xs uppercase">Market Cap</p>
                </div>
                <div className="glass-card px-4 py-3 text-center">
                  <p className="font-heading font-bold text-xl gradient-text-gold">1.2M+</p>
                  <p className="text-zumma-text-muted text-xs uppercase">Transactions</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="relative">
              <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-zumma-purple/10 rounded-full blur-[60px]" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-zumma-gold/10 rounded-full blur-[60px]" />
                <div className="space-y-4 relative z-10">
                  {['Smart Contract Audit', 'Liquidity Locked', 'Ownership Renounced', 'Community Governed', 'Anti-Whale Protection'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-zumma-purple to-zumma-gold flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                        ✓
                      </div>
                      <span className="text-zumma-text font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.1}>
          {highlights.map((item) => (
            <StaggerItem key={item.title}>
              <GlassCard className="text-center h-full" glow="purple">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zumma-purple/20 to-zumma-gold/20 border border-zumma-purple/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-zumma-purple" />
                </div>
                <h4 className="font-heading font-semibold text-lg mb-2">{item.title}</h4>
                <p className="text-zumma-text-dim text-sm leading-relaxed">{item.description}</p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
