'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlowButton } from '@/components/ui/GlowButton';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { TOKEN_CONFIG } from '@/lib/constants';
import { FiDownload, FiArrowRight, FiDollarSign, FiRefreshCw } from 'react-icons/fi';

const steps = [
  {
    number: '01',
    icon: FiDownload,
    title: 'Set Up a Wallet',
    description: 'Download MetaMask or Trust Wallet and create a new wallet. Secure your seed phrase safely.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    number: '02',
    icon: FiDollarSign,
    title: 'Get BNB',
    description: 'Buy BNB from a centralized exchange (Binance, Coinbase) and transfer it to your wallet.',
    color: 'from-zumma-gold to-orange-500',
  },
  {
    number: '03',
    icon: FiRefreshCw,
    title: 'Visit PancakeSwap',
    description: `Go to PancakeSwap, connect your wallet, paste the ZUMMA contract address, and set slippage to 5-7%.`,
    color: 'from-zumma-purple to-pink-500',
  },
  {
    number: '04',
    icon: FiArrowRight,
    title: 'Swap BNB for ZUMMA',
    description: 'Enter the amount of BNB you want to swap, confirm the transaction, and welcome to the ZummaCoin family!',
    color: 'from-zumma-green to-emerald-500',
  },
];

export function HowToBuySection() {
  return (
    <section id="how-to-buy" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="How to Buy"
          subtitle="Get your ZUMMA tokens in just 4 simple steps."
          gradient="gold"
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12" stagger={0.15}>
          {steps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="glass-card p-6 h-full relative overflow-hidden group">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                <div className="text-4xl font-heading font-black text-white/5 absolute top-4 right-4">
                  {step.number}
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 opacity-80`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-heading font-semibold text-lg mb-2 text-white">{step.title}</h4>
                <p className="text-zumma-text-dim text-sm leading-relaxed">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Contract Address */}
        <ScrollReveal>
          <div className="glass-card p-6 sm:p-8 max-w-2xl mx-auto text-center">
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2 font-heading">Contract Address</p>
            <div className="bg-zumma-dark rounded-xl p-4 mb-4 border border-zumma-border/50">
              <code className="text-zumma-text-dim text-xs sm:text-sm font-mono break-all">
                {TOKEN_CONFIG.contractAddress}
              </code>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <GlowButton variant="gold" href="/buy">
                Buy on Our Platform
              </GlowButton>
              <GlowButton variant="outline" href={TOKEN_CONFIG.dexUrl}>
                Buy on PancakeSwap
              </GlowButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
