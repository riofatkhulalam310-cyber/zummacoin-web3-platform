'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { TOKENOMICS_DATA } from '@/lib/constants';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { motion } from 'framer-motion';
import { FiLock, FiTrendingDown, FiPieChart, FiDollarSign } from 'react-icons/fi';

ChartJS.register(ArcElement, Tooltip, Legend);

const chartData = {
  labels: TOKENOMICS_DATA.map((item) => item.label),
  datasets: [
    {
      data: TOKENOMICS_DATA.map((item) => item.percentage),
      backgroundColor: TOKENOMICS_DATA.map((item) => item.color),
      borderColor: 'rgba(5, 5, 5, 0.8)',
      borderWidth: 3,
      hoverBorderColor: '#fff',
      hoverBorderWidth: 2,
      hoverOffset: 10,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '65%',
  plugins: {
    legend: {
      position: 'right' as const,
      labels: {
        color: '#E2E8F0',
        font: { family: 'Inter', size: 14 },
        padding: 20,
        usePointStyle: true,
        pointStyle: 'circle',
      },
    },
    tooltip: {
      backgroundColor: 'rgba(15, 15, 26, 0.95)',
      titleColor: '#fff',
      bodyColor: '#94A3B8',
      borderColor: 'rgba(153, 69, 255, 0.3)',
      borderWidth: 1,
      cornerRadius: 12,
      padding: 16,
      titleFont: { family: 'Orbitron', size: 14, weight: 700 as const },
      bodyFont: { family: 'Inter', size: 13 },
      callbacks: {
        label: (ctx: { label?: string; parsed?: number }) => ` ${ctx.label}: ${ctx.parsed}%`,
      },
    },
  },
};

export default function TokenomicsPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-zumma-gold/5 rounded-full blur-[150px]" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <SectionHeading
          title="Advanced Tokenomics"
          subtitle="Designed for long-term sustainability, scarcity, and community rewards."
          gradient="gold"
        />

        {/* Top Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <GlassCard padding="p-6" glow="gold" className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-zumma-gold/20 flex items-center justify-center mb-4">
              <FiPieChart className="w-6 h-6 text-zumma-gold" />
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">Total Supply</p>
            <p className="font-heading font-bold text-2xl">1,000,000,000</p>
          </GlassCard>
          
          <GlassCard padding="p-6" glow="purple" className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-zumma-purple/20 flex items-center justify-center mb-4">
              <FiTrendingDown className="w-6 h-6 text-zumma-purple" />
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">Deflationary</p>
            <p className="font-heading font-bold text-2xl">2% Auto-Burn</p>
          </GlassCard>

          <GlassCard padding="p-6" glow="green" className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-zumma-green/20 flex items-center justify-center mb-4">
              <FiDollarSign className="w-6 h-6 text-zumma-green" />
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">Initial Liquidity</p>
            <p className="font-heading font-bold text-2xl">200,000,000</p>
          </GlassCard>

          <GlassCard padding="p-6" glow="purple" className="text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-zumma-text-muted/20 flex items-center justify-center mb-4">
              <FiLock className="w-6 h-6 text-zumma-text" />
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">LP Lock</p>
            <p className="font-heading font-bold text-2xl">5 Years</p>
          </GlassCard>
        </div>

        {/* Detailed Chart */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <GlassCard className="h-[500px] flex items-center justify-center p-8">
            <div className="w-full h-full relative">
              <Doughnut data={chartData} options={chartOptions} />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none pr-32">
                <div className="text-center">
                  <p className="font-heading font-bold text-3xl gradient-text-gold">$ZUMMA</p>
                  <p className="text-zumma-text-muted text-sm uppercase">BEP-20</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-2xl mb-6">Allocation Details</h3>
            {TOKENOMICS_DATA.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-zumma-card border border-zumma-border/50 hover:border-zumma-border transition-colors"
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center font-heading font-bold text-lg border border-white/10" style={{ backgroundColor: `${item.color}20`, color: item.color }}>
                  {item.percentage}%
                </div>
                <div className="flex-1">
                  <h4 className="font-heading font-semibold text-white">{item.label}</h4>
                  <p className="text-zumma-text-dim text-sm">{item.amount} ZUMMA</p>
                </div>
                <div className="w-24 h-2 rounded-full bg-zumma-dark overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${item.percentage}%`, backgroundColor: item.color }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
