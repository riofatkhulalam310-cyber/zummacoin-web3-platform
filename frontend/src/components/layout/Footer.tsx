'use client';

import Link from 'next/link';
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/constants';
import { FaTwitter, FaTelegram, FaDiscord, FaReddit, FaYoutube, FaMedium, FaGithub } from 'react-icons/fa';
import { HiOutlineSparkles } from 'react-icons/hi';
import { motion } from 'framer-motion';
import { useState } from 'react';

const socialLinks = [
  { icon: FaTwitter, href: SITE_CONFIG.twitter, label: 'Twitter', color: 'hover:text-[#1DA1F2]' },
  { icon: FaTelegram, href: SITE_CONFIG.telegram, label: 'Telegram', color: 'hover:text-[#0088CC]' },
  { icon: FaDiscord, href: SITE_CONFIG.discord, label: 'Discord', color: 'hover:text-[#5865F2]' },
  { icon: FaReddit, href: SITE_CONFIG.reddit, label: 'Reddit', color: 'hover:text-[#FF4500]' },
  { icon: FaYoutube, href: SITE_CONFIG.youtube, label: 'YouTube', color: 'hover:text-[#FF0000]' },
  { icon: FaMedium, href: SITE_CONFIG.medium, label: 'Medium', color: 'hover:text-white' },
  { icon: FaGithub, href: SITE_CONFIG.github, label: 'GitHub', color: 'hover:text-white' },
];

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Staking', href: '/staking' },
      { label: 'Buy ZUMMA', href: '/buy' },
      { label: 'NFT Collection', href: '/nft' },
      { label: 'Governance', href: '/governance' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Whitepaper', href: '#' },
      { label: 'Documentation', href: '#' },
      { label: 'Audit Report', href: '#' },
      { label: 'Brand Kit', href: '#' },
      { label: 'Roadmap', href: '/#roadmap' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/#about' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy Policy', href: '#' },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative border-t border-zumma-border/30 bg-zumma-darker">
      {/* Gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zumma-purple/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zumma-purple to-zumma-gold flex items-center justify-center">
                <span className="font-heading font-black text-white text-lg">Z</span>
              </div>
              <span className="font-heading font-bold text-xl gradient-text-purple">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-zumma-text-dim mb-6 max-w-sm leading-relaxed">
              {SITE_CONFIG.description}
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-zumma-card border border-zumma-border rounded-xl text-sm focus:outline-none focus:border-zumma-purple/50 transition-colors placeholder:text-zumma-text-muted"
                required
              />
              <motion.button
                type="submit"
                className="px-4 py-3 bg-gradient-to-r from-zumma-purple to-zumma-purple-dark rounded-xl font-semibold text-sm hover:shadow-[0_0_20px_rgba(153,69,255,0.3)] transition-all cursor-pointer whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {subscribed ? '✓ Subscribed!' : 'Subscribe'}
              </motion.button>
            </form>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-xl bg-zumma-card border border-zumma-border/50 text-zumma-text-dim ${social.color} hover:border-zumma-purple/30 transition-all duration-300`}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-zumma-purple mb-4">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-zumma-text-dim hover:text-white text-sm transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zumma-border/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zumma-text-muted text-sm">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-zumma-text-muted text-sm">
            <HiOutlineSparkles className="w-4 h-4 text-zumma-gold" />
            Built with love for the community
          </div>
        </div>
      </div>
    </footer>
  );
}
