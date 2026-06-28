'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  gradient?: 'purple' | 'gold' | 'main' | 'green';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

const gradientClasses = {
  purple: 'gradient-text-purple',
  gold: 'gradient-text-gold',
  main: 'gradient-text-main',
  green: 'gradient-text-green',
};

export function SectionHeading({
  title,
  subtitle,
  gradient = 'main',
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const alignment = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <motion.div
      className={`mb-16 ${alignment[align]} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <motion.h2
        className={`text-3xl sm:text-4xl md:text-5xl font-heading font-bold ${gradientClasses[gradient]} mb-4`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-zumma-text-dim text-lg md:text-xl max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        className={`mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-zumma-purple to-zumma-gold ${
          align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''
        }`}
        initial={{ width: 0 }}
        whileInView={{ width: 96 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
      />
    </motion.div>
  );
}
