'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlowButton } from '@/components/ui/GlowButton';
import { ScrollReveal } from '@/components/animations/ScrollReveal';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zumma-purple/10" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <ScrollReveal direction="up">
          <div className="glass-card p-10 md:p-16 relative overflow-hidden border-zumma-purple/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-zumma-purple/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-zumma-gold/20 rounded-full blur-[100px]" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                Stay Ahead of the <span className="gradient-text-main">Curve</span>
              </h2>
              <p className="text-zumma-text-dim text-lg mb-8 max-w-2xl mx-auto">
                Join our newsletter to receive the latest updates on product launches, airdrops, and exclusive community events.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-xl bg-zumma-black border border-zumma-border focus:border-zumma-purple focus:outline-none focus:ring-1 focus:ring-zumma-purple transition-all placeholder:text-zumma-text-muted"
                  required
                  disabled={status === 'loading' || status === 'success'}
                />
                <GlowButton 
                  type="submit" 
                  variant="purple" 
                  size="lg"
                  disabled={status === 'loading' || status === 'success'}
                  className="min-w-[140px]"
                >
                  {status === 'loading' ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : status === 'success' ? (
                    'Subscribed!'
                  ) : (
                    'Subscribe'
                  )}
                </GlowButton>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
