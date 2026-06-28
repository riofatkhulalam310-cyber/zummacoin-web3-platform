'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { AIRDROP_TASKS } from '@/lib/constants';
import { FiGift, FiCopy, FiCheckCircle } from 'react-icons/fi';
import { FaTwitter, FaTelegram, FaDiscord } from 'react-icons/fa';

const iconMap: Record<string, any> = {
  twitter: FaTwitter,
  telegram: FaTelegram,
  discord: FaDiscord,
};

export default function AirdropPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <SectionHeading
          title="Airdrop Campaign"
          subtitle="Complete tasks, invite friends, and earn free ZUMMA tokens."
          gradient="main"
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* User Profile / Dashboard */}
          <div className="lg:col-span-1 space-y-6">
            <GlassCard padding="p-6" glow="purple">
              <div className="text-center mb-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-zumma-purple to-zumma-gold p-1 mb-4">
                  <div className="w-full h-full rounded-full bg-zumma-black flex items-center justify-center">
                    <FiGift className="w-8 h-8 text-zumma-gold" />
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl mb-1">Your Rewards</h3>
                <p className="text-zumma-text-muted text-sm">Connect wallet to view</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-zumma-text-dim">Total Points</span>
                  <span className="font-bold text-white">0</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-zumma-text-dim">Rank</span>
                  <span className="font-bold text-zumma-gold">Unranked</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-white/5">
                  <span className="text-zumma-text-dim">Referrals</span>
                  <span className="font-bold text-white">0</span>
                </div>
              </div>

              <GlowButton variant="purple" className="w-full">
                Connect Wallet
              </GlowButton>
            </GlassCard>

            <GlassCard padding="p-6" glow="gold">
              <h3 className="font-heading font-bold text-lg mb-4">Invite Friends</h3>
              <p className="text-zumma-text-dim text-sm mb-4">Earn 500 points for every friend who joins and completes at least one task.</p>
              
              <div className="flex items-center gap-2 bg-zumma-darker rounded-xl p-2 border border-zumma-border">
                <input 
                  type="text" 
                  value="Connect wallet to generate link" 
                  readOnly 
                  className="bg-transparent text-sm text-zumma-text-muted flex-1 outline-none px-2"
                />
                <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors" disabled>
                  <FiCopy className="w-4 h-4 text-white" />
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Task List */}
          <div className="lg:col-span-2">
            <GlassCard padding="p-6 sm:p-8">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-zumma-border">
                <h3 className="font-heading font-bold text-2xl">Available Tasks</h3>
                <span className="px-3 py-1 rounded-full bg-zumma-purple/20 text-zumma-purple text-sm font-semibold">
                  Phase 1 Active
                </span>
              </div>

              <div className="space-y-4">
                {AIRDROP_TASKS.map((task) => {
                  const Icon = iconMap[task.icon] || FiCheckCircle;
                  return (
                    <div key={task.id} className="flex items-center justify-between p-4 rounded-xl bg-zumma-darker border border-zumma-border hover:border-zumma-purple/50 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-zumma-purple/20 transition-colors">
                          <Icon className="w-6 h-6 text-white group-hover:text-zumma-purple" />
                        </div>
                        <div>
                          <h4 className="font-heading font-semibold text-white mb-1">{task.platform}</h4>
                          <p className="text-sm text-zumma-text-dim">{task.task}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="hidden sm:inline-block font-bold text-zumma-gold">+{task.points} pts</span>
                        <button className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
                          Start
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
