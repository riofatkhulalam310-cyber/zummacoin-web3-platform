'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { FiUsers, FiFileText, FiCheck, FiX, FiMinus } from 'react-icons/fi';
import { motion } from 'framer-motion';

const activeProposals = [
  {
    id: 'ZIP-12',
    title: 'Increase Marketing Allocation by 2%',
    status: 'Active',
    votesFor: 12500000,
    votesAgainst: 3200000,
    votesAbstain: 500000,
    endTime: '2 days left',
    description: 'Proposal to reallocate 2% of the Treasury fund to the Marketing wallet to aggressively push Phase 2 exchanges listings.',
  },
  {
    id: 'ZIP-11',
    title: 'Burn 10M ZUMMA from Treasury',
    status: 'Passed',
    votesFor: 28000000,
    votesAgainst: 1200000,
    votesAbstain: 0,
    endTime: 'Ended 3 days ago',
    description: 'Community vote to manually burn 10,000,000 ZUMMA tokens to increase scarcity and celebrate reaching 50k holders.',
  },
  {
    id: 'ZIP-10',
    title: 'Launch Cross-Chain Bridge to Polygon',
    status: 'Active',
    votesFor: 18500000,
    votesAgainst: 19500000,
    votesAbstain: 2000000,
    endTime: '5 hours left',
    description: 'Allocate development resources to build a native bridge between BNB Chain and Polygon for cross-chain liquidity.',
  }
];

export default function GovernancePage() {
  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-zumma-purple/10 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            title="DAO Governance"
            subtitle="Shape the future of ZummaCoin. Your tokens represent your voting power."
            gradient="purple"
            align="left"
            className="mb-0"
          />
          <div className="mt-6 md:mt-0">
            <GlowButton variant="purple">Create Proposal</GlowButton>
          </div>
        </div>

        {/* User Voting Power */}
        <GlassCard className="mb-12" glow="purple">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-zumma-purple/20 flex items-center justify-center">
                <FiUsers className="w-8 h-8 text-zumma-purple" />
              </div>
              <div>
                <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-1">Your Voting Power</p>
                <div className="flex items-end gap-2">
                  <p className="font-heading font-bold text-3xl">0</p>
                  <p className="text-zumma-text-dim mb-1">vZUMMA</p>
                </div>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-zumma-text-dim mb-2">Voting power is determined by your staked ZUMMA and NFT multipliers.</p>
              <button className="text-zumma-purple hover:text-zumma-purple-light font-medium text-sm transition-colors">
                Connect wallet to view details &rarr;
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Proposals List */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 border-b border-zumma-border pb-4">
            <button className="text-white font-semibold">Active (2)</button>
            <button className="text-zumma-text-muted hover:text-white transition-colors">Passed (15)</button>
            <button className="text-zumma-text-muted hover:text-white transition-colors">Rejected (4)</button>
          </div>

          {activeProposals.map((proposal, i) => {
            const totalVotes = proposal.votesFor + proposal.votesAgainst + proposal.votesAbstain;
            const forPercent = ((proposal.votesFor / totalVotes) * 100).toFixed(1);
            const againstPercent = ((proposal.votesAgainst / totalVotes) * 100).toFixed(1);

            return (
              <motion.div
                key={proposal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard padding="p-6">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-zumma-text-muted font-mono text-sm">{proposal.id}</span>
                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                          proposal.status === 'Active' ? 'bg-zumma-green/20 text-zumma-green' : 'bg-zumma-purple/20 text-zumma-purple'
                        }`}>
                          {proposal.status}
                        </span>
                        <span className="text-zumma-text-dim text-sm ml-auto">{proposal.endTime}</span>
                      </div>
                      <h3 className="font-heading font-bold text-xl mb-2">{proposal.title}</h3>
                      <p className="text-zumma-text-dim text-sm leading-relaxed mb-6">{proposal.description}</p>
                      
                      <div className="flex gap-3">
                        <button className="px-4 py-2 rounded-lg bg-zumma-green/10 text-zumma-green border border-zumma-green/30 hover:bg-zumma-green/20 font-medium transition-colors flex items-center gap-2">
                          <FiCheck className="w-4 h-4" /> For
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500/20 font-medium transition-colors flex items-center gap-2">
                          <FiX className="w-4 h-4" /> Against
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-white/5 text-zumma-text-dim border border-white/10 hover:bg-white/10 font-medium transition-colors flex items-center gap-2">
                          <FiMinus className="w-4 h-4" /> Abstain
                        </button>
                      </div>
                    </div>

                    {/* Results */}
                    <div className="lg:w-72 bg-zumma-darker rounded-xl p-4 border border-zumma-border">
                      <h4 className="font-semibold text-sm mb-4">Current Results</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-zumma-green">For</span>
                            <span>{forPercent}%</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-zumma-dark overflow-hidden">
                            <div className="h-full bg-zumma-green" style={{ width: `${forPercent}%` }} />
                          </div>
                          <p className="text-xs text-zumma-text-muted mt-1 text-right">{(proposal.votesFor / 1000000).toFixed(1)}M votes</p>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-red-500">Against</span>
                            <span>{againstPercent}%</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-zumma-dark overflow-hidden">
                            <div className="h-full bg-red-500" style={{ width: `${againstPercent}%` }} />
                          </div>
                          <p className="text-xs text-zumma-text-muted mt-1 text-right">{(proposal.votesAgainst / 1000000).toFixed(1)}M votes</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
