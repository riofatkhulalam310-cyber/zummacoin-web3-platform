'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowButton } from '@/components/ui/GlowButton';
import { FiImage, FiHeart, FiLock } from 'react-icons/fi';
import { motion } from 'framer-motion';

// Mock NFT Data
const nfts = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  name: `Zumma Genesis #${1000 + i}`,
  rarity: i % 4 === 0 ? 'Legendary' : i % 3 === 0 ? 'Epic' : i % 2 === 0 ? 'Rare' : 'Common',
  price: '2.5 BNB',
}));

const rarityColors: Record<string, string> = {
  Legendary: 'from-zumma-gold to-orange-500 text-zumma-gold',
  Epic: 'from-zumma-purple to-pink-500 text-zumma-purple',
  Rare: 'from-blue-400 to-cyan-500 text-cyan-400',
  Common: 'from-gray-400 to-gray-600 text-gray-400',
};

export default function NFTPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-zumma-purple/10 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <SectionHeading
          title="Genesis NFT Collection"
          subtitle="Exclusive digital collectibles providing staking multipliers, governance boosts, and ecosystem perks."
          gradient="purple"
        />

        {/* Mint Section */}
        <GlassCard className="mb-16 p-8 relative overflow-hidden" glow="gold">
          <div className="absolute inset-0 cyber-grid opacity-20 pointer-events-none" />
          <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-zumma-green/20 text-zumma-green text-sm font-bold mb-4">
                🟢 Minting Live
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
                Mint Your Genesis NFT
              </h2>
              <p className="text-zumma-text-dim mb-6 leading-relaxed">
                Only 10,000 Genesis NFTs will ever exist. Minting provides you with a random rarity tier, each offering unique benefits within the ZummaCoin ecosystem.
              </p>
              
              <div className="space-y-4 mb-8 max-w-sm">
                <div className="flex justify-between text-sm">
                  <span className="text-zumma-text-muted">Price per NFT:</span>
                  <span className="font-bold text-white">0.5 BNB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-zumma-text-muted">Max per wallet:</span>
                  <span className="font-bold text-white">10</span>
                </div>
                
                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zumma-text-muted">Total Minted</span>
                    <span className="text-zumma-gold font-bold">2,450 / 10,000</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zumma-dark overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-zumma-purple to-zumma-gold"
                      initial={{ width: 0 }}
                      animate={{ width: '24.5%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 max-w-sm">
                <div className="flex items-center bg-zumma-darker rounded-xl border border-zumma-border p-1">
                  <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors text-xl font-bold text-zumma-text-muted">-</button>
                  <span className="w-12 text-center font-bold">1</span>
                  <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors text-xl font-bold text-zumma-text">+</button>
                </div>
                <GlowButton variant="gold" className="flex-1 text-black">
                  Connect to Mint
                </GlowButton>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              {/* Animated dummy card showing potential NFT */}
              <motion.div 
                className="w-64 h-80 rounded-2xl bg-gradient-to-br from-zumma-purple/40 to-zumma-gold/40 border-2 border-white/20 p-2 shadow-[0_0_50px_rgba(153,69,255,0.3)]"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-full h-full rounded-xl bg-zumma-black flex flex-col items-center justify-center relative overflow-hidden">
                  <FiImage className="w-16 h-16 text-white/10 mb-4" />
                  <p className="font-heading font-bold text-lg text-white/50 tracking-widest uppercase">Mystery Box</p>
                  <div className="absolute inset-0 bg-gradient-to-t from-zumma-purple/20 to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>

        {/* Gallery */}
        <h3 className="font-heading font-bold text-2xl mb-8">Recent Mints</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nfts.map((nft, i) => (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard padding="p-0" className="overflow-hidden group">
                {/* Image Placeholder */}
                <div className="w-full aspect-square bg-zumma-darker relative">
                  <div className={`absolute top-2 right-2 px-2 py-1 rounded bg-black/60 backdrop-blur-sm border border-white/10 text-xs font-bold ${rarityColors[nft.rarity].split(' ')[1]}`}>
                    {nft.rarity}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FiImage className="w-12 h-12 text-white/5" />
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-zumma-purple transition-colors flex items-center justify-center text-white">
                      <FiHeart className="w-5 h-5" />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-zumma-gold hover:text-black transition-colors flex items-center justify-center text-white">
                      <FiLock className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                {/* Details */}
                <div className="p-4 border-t border-zumma-border">
                  <h4 className="font-heading font-semibold text-lg mb-2">{nft.name}</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-zumma-text-dim">Last Sold</span>
                    <span className="font-bold text-white">{nft.price}</span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
