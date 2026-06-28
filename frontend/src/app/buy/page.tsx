'use client';

import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { FiSettings, FiArrowDown } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function BuyPage() {
  const [bnbAmount, setBnbAmount] = useState('');
  const [zummaAmount, setZummaAmount] = useState('');
  const rate = 125000; // 1 BNB = 125,000 ZUMMA

  const handleBnbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBnbAmount(val);
    setZummaAmount(val ? (parseFloat(val) * rate).toString() : '');
  };

  return (
    <div className="pt-32 pb-20 min-h-screen relative flex flex-col items-center">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-zumma-gold/10 rounded-full blur-[150px]" />
      
      <div className="max-w-xl w-full mx-auto px-4 relative z-10">
        <SectionHeading
          title="Swap Tokens"
          subtitle="Trade BNB for ZUMMA instantly with low fees."
          gradient="gold"
        />

        <GlassCard padding="p-6 sm:p-8" glow="gold">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-bold text-xl">Swap</h3>
            <button className="p-2 rounded-lg hover:bg-white/10 transition-colors text-zumma-text-muted hover:text-white">
              <FiSettings className="w-5 h-5" />
            </button>
          </div>

          {/* You Pay */}
          <div className="bg-zumma-darker rounded-2xl p-4 mb-2 border border-zumma-border focus-within:border-zumma-gold/50 transition-colors">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-zumma-text-dim">You pay</span>
              <span className="text-sm text-zumma-text-dim">Balance: 0.00 BNB</span>
            </div>
            <div className="flex items-center justify-between">
              <input
                type="number"
                placeholder="0.0"
                value={bnbAmount}
                onChange={handleBnbChange}
                className="bg-transparent text-3xl font-heading font-bold outline-none w-full text-white placeholder:text-zumma-text-muted"
              />
              <div className="flex items-center gap-2 bg-zumma-card px-3 py-1.5 rounded-xl border border-zumma-border shrink-0">
                <div className="w-6 h-6 rounded-full bg-[#F3BA2F] flex items-center justify-center">
                  <span className="text-black text-xs font-bold">B</span>
                </div>
                <span className="font-bold">BNB</span>
              </div>
            </div>
          </div>

          {/* Swap Icon */}
          <div className="flex justify-center -my-3 relative z-10">
            <motion.div 
              className="w-10 h-10 rounded-xl bg-zumma-card border-4 border-zumma-card flex items-center justify-center text-zumma-text-muted"
              whileHover={{ rotate: 180, scale: 1.1 }}
            >
              <FiArrowDown className="w-5 h-5" />
            </motion.div>
          </div>

          {/* You Receive */}
          <div className="bg-zumma-darker rounded-2xl p-4 mt-2 mb-6 border border-zumma-border">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-zumma-text-dim">You receive</span>
              <span className="text-sm text-zumma-text-dim">Balance: 0.00 ZUMMA</span>
            </div>
            <div className="flex items-center justify-between">
              <input
                type="number"
                placeholder="0.0"
                value={zummaAmount}
                readOnly
                className="bg-transparent text-3xl font-heading font-bold outline-none w-full text-white placeholder:text-zumma-text-muted"
              />
              <div className="flex items-center gap-2 bg-zumma-card px-3 py-1.5 rounded-xl border border-zumma-border shrink-0">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-zumma-purple to-zumma-gold flex items-center justify-center">
                  <span className="text-white text-xs font-bold">Z</span>
                </div>
                <span className="font-bold">ZUMMA</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-3 mb-6 p-4 rounded-xl bg-zumma-purple/5 border border-zumma-purple/10">
            <div className="flex justify-between text-sm">
              <span className="text-zumma-text-dim">Rate</span>
              <span className="font-medium">1 BNB = {rate.toLocaleString()} ZUMMA</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zumma-text-dim">Slippage Tolerance</span>
              <span className="font-medium text-zumma-green">0.5%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zumma-text-dim">Network Fee</span>
              <span className="font-medium">~$0.12</span>
            </div>
          </div>

          <GlowButton variant="gold" className="w-full text-lg" size="lg">
            Connect Wallet to Swap
          </GlowButton>
        </GlassCard>
      </div>
    </div>
  );
}
