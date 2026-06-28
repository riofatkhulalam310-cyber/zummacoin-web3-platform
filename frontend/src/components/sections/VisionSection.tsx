'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { FiTarget, FiEye, FiHeart } from 'react-icons/fi';
import { motion } from 'framer-motion';

const visionCards = [
  {
    icon: FiTarget,
    title: 'Mission',
    description: 'To democratize decentralized finance by building accessible, secure, and innovative blockchain solutions that empower every individual to participate in the global economy.',
    color: 'from-zumma-purple to-blue-500',
  },
  {
    icon: FiEye,
    title: 'Vision',
    description: 'To become the leading DeFi ecosystem on BNB Smart Chain, recognized globally for innovation, security, and community-driven growth that sets new industry standards.',
    color: 'from-zumma-gold to-orange-500',
  },
  {
    icon: FiHeart,
    title: 'Values',
    description: 'Transparency, security, innovation, and community. Every decision we make is guided by these core principles to ensure long-term value for our holders.',
    color: 'from-zumma-green to-teal-500',
  },
];

export function VisionSection() {
  return (
    <section id="vision" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zumma-purple/20 to-transparent" />
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Our Vision"
          subtitle="Building the future of finance, one block at a time."
          gradient="gold"
        />

        <div className="grid md:grid-cols-3 gap-8">
          {visionCards.map((card, i) => (
            <ScrollReveal key={card.title} direction="up" delay={i * 0.15}>
              <motion.div
                className="glass-card p-8 h-full relative overflow-hidden group"
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 opacity-80`}>
                  <card.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-white">{card.title}</h3>
                <p className="text-zumma-text-dim leading-relaxed">{card.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
