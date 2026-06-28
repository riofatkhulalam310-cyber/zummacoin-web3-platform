'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'purple' | 'gold' | 'green' | 'none';
  onClick?: () => void;
  padding?: string;
}

const glowColors = {
  purple: 'hover:shadow-[0_0_40px_rgba(153,69,255,0.15)] hover:border-zumma-purple/30',
  gold: 'hover:shadow-[0_0_40px_rgba(255,215,0,0.15)] hover:border-zumma-gold/30',
  green: 'hover:shadow-[0_0_40px_rgba(20,241,149,0.15)] hover:border-zumma-green/30',
  none: '',
};

export function GlassCard({
  children,
  className = '',
  hover = true,
  glow = 'purple',
  onClick,
  padding = 'p-6',
}: GlassCardProps) {
  return (
    <motion.div
      className={`
        glass-card ${padding}
        transition-all duration-500 ease-out
        ${hover ? glowColors[glow] : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
      whileHover={hover ? { y: -5, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}
