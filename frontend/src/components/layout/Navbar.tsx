'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants';
import { FiMenu, FiX } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-nav py-3'
            : 'bg-transparent py-5'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                className="relative"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zumma-purple to-zumma-gold flex items-center justify-center">
                  <span className="font-heading font-black text-white text-lg">Z</span>
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-zumma-purple to-zumma-gold opacity-50 blur-lg group-hover:opacity-80 transition-opacity" />
              </motion.div>
              <span className="font-heading font-bold text-xl hidden sm:block">
                <span className="gradient-text-purple">{SITE_CONFIG.name}</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(item.href.split('#')[0]));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'text-zumma-purple'
                        : 'text-zumma-text-dim hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-zumma-purple to-zumma-gold rounded-full"
                        layoutId="navIndicator"
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <ConnectButton
                  chainStatus="icon"
                  accountStatus="avatar"
                  showBalance={false}
                />
              </div>

              <Link
                href="/buy"
                className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-zumma-gold to-zumma-gold-dark text-black font-heading font-semibold text-sm rounded-xl hover:shadow-[0_0_30px_rgba(255,215,0,0.3)] transition-all duration-300"
              >
                <HiOutlineSparkles className="w-4 h-4" />
                Buy ZUMMA
              </Link>

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] glass-nav border-l border-zumma-border/30 p-8 pt-24 flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="flex flex-col gap-2 flex-1">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={`block px-4 py-3 rounded-xl text-lg font-medium transition-all duration-300 ${
                        pathname === item.href
                          ? 'bg-zumma-purple/10 text-zumma-purple'
                          : 'text-zumma-text-dim hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="pt-6 border-t border-zumma-border/30 space-y-3">
                <ConnectButton
                  chainStatus="full"
                  accountStatus="full"
                  showBalance
                />
                <Link
                  href="/buy"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-zumma-gold to-zumma-gold-dark text-black font-heading font-semibold rounded-xl"
                >
                  <HiOutlineSparkles className="w-4 h-4" />
                  Buy ZUMMA
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
