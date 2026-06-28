'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { STAKING_POOLS } from '@/lib/constants';
import { FiLock, FiUnlock, FiCheckCircle } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function StakingPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-zumma-green/10 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <SectionHeading
          title="Staking Hub"
          subtitle="Lock your ZUMMA tokens to earn high-yield passive income and secure the network."
          gradient="green"
        />

        {/* Global Stats */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          <GlassCard padding="p-6" glow="green" className="text-center">
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">Total Value Locked</p>
            <p className="font-heading font-bold text-3xl text-zumma-green">$12.5M</p>
          </GlassCard>
          <GlassCard padding="p-6" glow="green" className="text-center">
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">Total ZUMMA Staked</p>
            <p className="font-heading font-bold text-3xl">152,500,000</p>
          </GlassCard>
          <GlassCard padding="p-6" glow="green" className="text-center">
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">My Staked Balance</p>
            <p className="font-heading font-bold text-3xl">0.00</p>
          </GlassCard>
        </div>

        {/* Pools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STAKING_POOLS.map((pool, i) => (
            <motion.div
              key={pool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col" glow="green">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${pool.lockPeriod === 0 ? 'bg-zumma-purple/20' : 'bg-zumma-green/20'}`}>
                    {pool.lockPeriod === 0 ? (
                      <FiUnlock className="w-6 h-6 text-zumma-purple" />
                    ) : (
                      <FiLock className="w-6 h-6 text-zumma-green" />
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-heading font-bold text-2xl text-white">{pool.apr}%</p>
                    <p className="text-zumma-text-muted text-xs uppercase tracking-widest">APR</p>
                  </div>
                </div>

                <h3 className="font-heading font-bold text-xl mb-2">{pool.name}</h3>
                <p className="text-zumma-text-dim text-sm mb-6 flex-1">{pool.description}</p>

                <div className="space-y-3 mb-6 bg-zumma-darker/50 rounded-xl p-4 border border-zumma-border/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-zumma-text-muted">Min Stake:</span>
                    <span className="font-medium">{pool.minStake.toLocaleString()} ZUMMA</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zumma-text-muted">Total Pool:</span>
                    <span className="font-medium">{pool.totalStaked} ZUMMA</span>
                  </div>
                </div>

                <GlowButton variant={pool.lockPeriod === 0 ? 'purple' : 'green'} className="w-full">
                  Connect Wallet
                </GlowButton>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-20">
          <SectionHeading title="How it Works" gradient="main" className="mb-12" />
          <div className="grid md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
            <div>
              <div className="w-16 h-16 mx-auto rounded-full bg-zumma-purple/20 flex items-center justify-center mb-4">
                <FiLock className="w-8 h-8 text-zumma-purple" />
              </div>
              <h4 className="font-heading font-bold text-lg mb-2">1. Choose a Pool</h4>
              <p className="text-zumma-text-dim text-sm">Select between flexible staking or lock your tokens for higher APY.</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto rounded-full bg-zumma-gold/20 flex items-center justify-center mb-4">
                <FiCheckCircle className="w-8 h-8 text-zumma-gold" />
              </div>
              <h4 className="font-heading font-bold text-lg mb-2">2. Stake ZUMMA</h4>
              <p className="text-zumma-text-dim text-sm">Approve the contract and deposit your tokens into the pool.</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto rounded-full bg-zumma-green/20 flex items-center justify-center mb-4">
                <FiUnlock className="w-8 h-8 text-zumma-green" />
              </div>
              <h4 className="font-heading font-bold text-lg mb-2">3. Earn & Claim</h4>
              <p className="text-zumma-text-dim text-sm">Watch your rewards grow in real-time and claim them whenever you want.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
