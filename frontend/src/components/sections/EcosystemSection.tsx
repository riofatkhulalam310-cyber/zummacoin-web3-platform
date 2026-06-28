'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { StaggerContainer, StaggerItem, ScrollReveal } from '@/components/animations/ScrollReveal';
import { FiDatabase, FiRefreshCw, FiPieChart, FiGlobe } from 'react-icons/fi';
import { motion } from 'framer-motion';

const ecosystemNodes = [
  {
    title: 'DeFi Swap',
    description: 'Swap tokens instantly with minimal fees using our automated market maker protocol.',
    icon: FiRefreshCw,
    color: 'from-blue-500 to-cyan-500',
    position: 'top-0 left-1/4',
  },
  {
    title: 'Staking Hub',
    description: 'Earn high-yield passive income by locking your ZUMMA tokens in our secure pools.',
    icon: FiDatabase,
    color: 'from-zumma-purple to-pink-500',
    position: 'top-1/4 right-0',
  },
  {
    title: 'Analytics',
    description: 'Real-time blockchain data, price charts, and whale tracking on our comprehensive dashboard.',
    icon: FiPieChart,
    color: 'from-zumma-gold to-orange-500',
    position: 'bottom-1/4 left-0',
  },
  {
    title: 'Cross-Chain',
    description: 'Seamlessly bridge your assets across multiple blockchain networks.',
    icon: FiGlobe,
    color: 'from-zumma-green to-emerald-500',
    position: 'bottom-0 right-1/4',
  },
];

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zumma-purple/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="The Ecosystem"
          subtitle="A fully integrated suite of decentralized applications built around the ZUMMA token."
          gradient="main"
        />

        <div className="hidden lg:block relative h-[600px] max-w-4xl mx-auto mt-20">
          {/* Central Node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.div
              className="w-32 h-32 rounded-full bg-gradient-to-br from-zumma-purple to-zumma-gold p-1"
              animate={{
                boxShadow: ['0 0 40px rgba(153,69,255,0.3)', '0 0 80px rgba(255,215,0,0.4)', '0 0 40px rgba(153,69,255,0.3)'],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <div className="w-full h-full rounded-full bg-zumma-black flex items-center justify-center flex-col">
                <span className="font-heading font-black text-2xl gradient-text-main">ZUMMA</span>
                <span className="text-zumma-text-muted text-xs uppercase mt-1">Core</span>
              </div>
            </motion.div>
          </div>

          {/* Connected Nodes */}
          {ecosystemNodes.map((node, index) => (
            <ScrollReveal key={node.title} delay={index * 0.2}>
              <div className={`absolute w-64 ${node.position} z-10`}>
                <GlassCard className="p-5 text-center group hover:-translate-y-2 transition-transform duration-300">
                  <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center mb-4`}>
                    <node.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-lg mb-2">{node.title}</h4>
                  <p className="text-zumma-text-dim text-xs leading-relaxed">{node.description}</p>
                </GlassCard>
              </div>
            </ScrollReveal>
          ))}

          {/* SVG Connectors */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ filter: 'drop-shadow(0 0 8px rgba(153,69,255,0.3))' }}>
            {/* Top Left to Center */}
            <motion.path
              d="M 280 120 Q 450 150 450 300"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1.5 }}
            />
            {/* Top Right to Center */}
            <motion.path
              d="M 600 200 Q 450 200 450 300"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1.5, delay: 0.2 }}
            />
            {/* Bottom Left to Center */}
            <motion.path
              d="M 280 480 Q 450 450 450 300"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1.5, delay: 0.4 }}
            />
            {/* Bottom Right to Center */}
            <motion.path
              d="M 600 450 Q 450 400 450 300"
              fill="none"
              stroke="url(#grad1)"
              strokeWidth="2"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1.5, delay: 0.6 }}
            />
            
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9945FF" />
                <stop offset="100%" stopColor="#FFD700" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden mt-12">
          <StaggerContainer className="grid gap-6 sm:grid-cols-2" stagger={0.1}>
            {ecosystemNodes.map((node) => (
              <StaggerItem key={node.title}>
                <GlassCard className="h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${node.color} flex items-center justify-center mb-4`}>
                    <node.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-lg mb-2">{node.title}</h4>
                  <p className="text-zumma-text-dim text-sm leading-relaxed">{node.description}</p>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
