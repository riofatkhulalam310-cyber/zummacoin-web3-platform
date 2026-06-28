'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { SITE_CONFIG } from '@/lib/constants';
import { FaTwitter, FaTelegram, FaDiscord } from 'react-icons/fa';

const socialStats = [
  {
    name: 'Twitter',
    icon: FaTwitter,
    count: 125000,
    label: 'Followers',
    url: SITE_CONFIG.twitter,
    color: 'from-[#1DA1F2]/20 to-transparent border-[#1DA1F2]/30',
    iconColor: 'text-[#1DA1F2]',
  },
  {
    name: 'Telegram',
    icon: FaTelegram,
    count: 85000,
    label: 'Members',
    url: SITE_CONFIG.telegram,
    color: 'from-[#0088CC]/20 to-transparent border-[#0088CC]/30',
    iconColor: 'text-[#0088CC]',
  },
  {
    name: 'Discord',
    icon: FaDiscord,
    count: 45000,
    label: 'Members',
    url: SITE_CONFIG.discord,
    color: 'from-[#5865F2]/20 to-transparent border-[#5865F2]/30',
    iconColor: 'text-[#5865F2]',
  },
];

export function CommunitySection() {
  return (
    <section id="community" className="section-padding relative overflow-hidden bg-zumma-darker">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <div>
              <SectionHeading
                title="Join the Community"
                subtitle="Be part of a global movement. Connect with thousands of DeFi enthusiasts, participate in discussions, and shape the future of ZummaCoin."
                gradient="purple"
                align="left"
                className="mb-8"
              />
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-zumma-purple/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-zumma-purple font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg">Stay Updated</h4>
                    <p className="text-zumma-text-dim text-sm">Get the latest news, announcements, and development updates.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-zumma-gold/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-zumma-gold font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg">Earn Rewards</h4>
                    <p className="text-zumma-text-dim text-sm">Participate in community events, airdrops, and bounties.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-zumma-green/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-zumma-green font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg">Shape the Future</h4>
                    <p className="text-zumma-text-dim text-sm">Vote on governance proposals and influence the roadmap.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <GlowButton variant="purple" href={SITE_CONFIG.telegram}>Join Telegram</GlowButton>
                <GlowButton variant="outline" href={SITE_CONFIG.discord}>Join Discord</GlowButton>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <StaggerContainer className="grid gap-4" stagger={0.15}>
              {socialStats.map((stat) => (
                <StaggerItem key={stat.name}>
                  <a href={stat.url} target="_blank" rel="noopener noreferrer" className="block">
                    <GlassCard 
                      className={`flex items-center p-6 bg-gradient-to-r ${stat.color} hover:bg-white/[0.05] transition-all duration-300`}
                      hover={true}
                    >
                      <div className={`w-14 h-14 rounded-full bg-zumma-black flex items-center justify-center mr-6 border border-white/5`}>
                        <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-heading font-bold text-xl mb-1">{stat.name}</h4>
                        <p className="text-zumma-text-muted text-sm">{stat.label}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-heading font-bold text-2xl text-white">
                          <AnimatedCounter end={stat.count} suffix="+" duration={3} />
                        </span>
                      </div>
                    </GlassCard>
                  </a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
