'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { GlowButton } from '@/components/ui/GlowButton';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { TypeWriter } from '@/components/animations/TypeWriter';
import { SITE_CONFIG, LIVE_STATS_MOCK } from '@/lib/constants';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const HeroScene = dynamic(
  () => import('@/components/3d/HeroScene').then((mod) => ({ default: mod.HeroScene })),
  { ssr: false }
);

export function HeroSection() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2025-12-31T23:59:59');
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = targetDate.getTime() - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <HeroScene />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-zumma-black/40 via-transparent to-zumma-black z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-zumma-black/60 via-transparent to-zumma-black/60 z-[1]" />

      {/* Cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-30 z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zumma-purple/10 border border-zumma-purple/20 text-zumma-purple text-sm font-medium mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <HiOutlineSparkles className="w-4 h-4" />
          <span>Audited by CertiK • Live on BNB Chain</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="block text-white mb-2">The Future of</span>
          <span className="gradient-text-main">
            <TypeWriter
              sequences={[
                'Decentralized Finance',
                3000,
                'DeFi Innovation',
                3000,
                'Crypto Revolution',
                3000,
                'Web3 Economy',
                3000,
              ]}
              speed={40}
              cursor
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg sm:text-xl text-zumma-text-dim max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {SITE_CONFIG.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <ConnectButton.Custom>
            {({ openConnectModal, account, mounted }) => {
              if (!mounted) return null;
              if (account) {
                return (
                  <GlowButton variant="purple" size="lg" href="/dashboard">
                    Launch App
                  </GlowButton>
                );
              }
              return (
                <GlowButton variant="purple" size="lg" onClick={openConnectModal}>
                  Connect Wallet
                </GlowButton>
              );
            }}
          </ConnectButton.Custom>
          <GlowButton variant="gold" size="lg" href="/buy">
            Buy ZummaCoin
          </GlowButton>
          <GlowButton variant="outline" size="lg" href="/dashboard">
            Launch App
          </GlowButton>
        </motion.div>

        {/* Live Stats */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {[
            { label: 'Price', value: LIVE_STATS_MOCK.price, prefix: '$', decimals: 5 },
            { label: 'Market Cap', value: LIVE_STATS_MOCK.marketCap, prefix: '$', format: true },
            { label: 'Holders', value: LIVE_STATS_MOCK.holders },
            { label: '24h Volume', value: LIVE_STATS_MOCK.volume24h, prefix: '$', format: true },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4 text-center">
              <p className="text-zumma-text-muted text-xs uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="font-heading font-bold text-lg sm:text-xl gradient-text-gold">
                {stat.format ? (
                  formatCurrency(stat.value)
                ) : (
                  <AnimatedCounter
                    end={stat.value}
                    prefix={stat.prefix || ''}
                    decimals={stat.decimals || 0}
                  />
                )}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Countdown */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <p className="text-zumma-text-muted text-sm mb-4 uppercase tracking-wider font-heading">
            Phase 4 Launch Countdown
          </p>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            {[
              { value: countdown.days, label: 'Days' },
              { value: countdown.hours, label: 'Hours' },
              { value: countdown.minutes, label: 'Min' },
              { value: countdown.seconds, label: 'Sec' },
            ].map((unit) => (
              <div key={unit.label} className="glass-card px-4 py-3 sm:px-6 sm:py-4 min-w-[70px] text-center">
                <span className="block font-heading font-bold text-2xl sm:text-3xl gradient-text-purple">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-zumma-text-muted text-xs uppercase tracking-wider">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <span className="text-zumma-text-muted text-xs uppercase tracking-wider">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown className="w-5 h-5 text-zumma-purple" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
