'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { PARTNERS } from '@/lib/constants';
import { motion } from 'framer-motion';

export function PartnersSection() {
  // Duplicate array for infinite scroll effect
  const partnerList = [...PARTNERS, ...PARTNERS];

  return (
    <section className="py-20 relative overflow-hidden border-y border-zumma-border/30 bg-zumma-dark">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <SectionHeading
          title="Trusted By Industry Leaders"
          gradient="gold"
          className="mb-0"
        />
      </div>

      <div className="relative w-full overflow-hidden flex">
        {/* Fade overlays for smooth edges */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-zumma-dark to-transparent z-10" />
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-zumma-dark to-transparent z-10" />

        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 25, repeat: Infinity }}
        >
          {partnerList.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex items-center justify-center w-64 h-24 glass-card border border-zumma-border/50 bg-zumma-card hover:border-zumma-purple/30 transition-colors group flex-shrink-0"
            >
              <div className="text-center">
                <p className="font-heading font-bold text-xl text-zumma-text-dim group-hover:text-white transition-colors">
                  {partner.name}
                </p>
                <p className="text-xs text-zumma-purple uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {partner.category}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
