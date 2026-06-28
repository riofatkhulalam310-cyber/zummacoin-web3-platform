'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  variant?: 'purple' | 'gold' | 'green' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

const variants = {
  purple: 'bg-gradient-to-r from-zumma-purple to-zumma-purple-dark hover:from-zumma-purple-light hover:to-zumma-purple shadow-[0_0_30px_rgba(153,69,255,0.3)] hover:shadow-[0_0_50px_rgba(153,69,255,0.5)]',
  gold: 'bg-gradient-to-r from-zumma-gold to-zumma-gold-dark hover:from-zumma-gold-light hover:to-zumma-gold shadow-[0_0_30px_rgba(255,215,0,0.3)] hover:shadow-[0_0_50px_rgba(255,215,0,0.5)] text-black',
  green: 'bg-gradient-to-r from-zumma-green to-emerald-500 hover:from-emerald-400 hover:to-zumma-green shadow-[0_0_30px_rgba(20,241,149,0.3)] hover:shadow-[0_0_50px_rgba(20,241,149,0.5)] text-black',
  outline: 'bg-transparent border border-zumma-purple/50 hover:border-zumma-purple hover:bg-zumma-purple/10 hover:shadow-[0_0_30px_rgba(153,69,255,0.2)]',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function GlowButton({
  children,
  variant = 'purple',
  size = 'md',
  onClick,
  href,
  disabled = false,
  className = '',
  type = 'button',
}: GlowButtonProps) {
  const baseClasses = `
    relative inline-flex items-center justify-center gap-2
    font-heading font-semibold tracking-wider uppercase
    rounded-xl transition-all duration-300 ease-out
    ${variants[variant]}
    ${sizes[size]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${className}
  `;

  const content = (
    <motion.span
      className="relative z-10 flex items-center gap-2"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      whileHover={disabled ? {} : { scale: 1.05, y: -2 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
    >
      {content}
    </motion.button>
  );
}
