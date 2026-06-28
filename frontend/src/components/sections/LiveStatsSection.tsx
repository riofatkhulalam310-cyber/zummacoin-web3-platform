'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { LIVE_STATS_MOCK } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const generateMiniChartData = () => {
  return Array.from({ length: 24 }).map(() => Math.random() * 10 + 50);
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
  scales: { x: { display: false }, y: { display: false } },
  elements: { point: { radius: 0 } },
};

export function LiveStatsSection() {
  return (
    <section className="py-20 relative border-t border-zumma-border/30 bg-zumma-black">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          title="Network Statistics"
          subtitle="Real-time on-chain data powering the ecosystem."
          gradient="purple"
        />

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" stagger={0.1}>
          {[
            { label: 'Total Value Locked', value: 12500000, prefix: '$', format: true, color: 'text-zumma-purple', gradient: 'from-zumma-purple/20' },
            { label: 'Tokens Burned', value: LIVE_STATS_MOCK.burned, color: 'text-zumma-gold', gradient: 'from-zumma-gold/20' },
            { label: 'Total Transactions', value: LIVE_STATS_MOCK.totalTransactions, color: 'text-zumma-green', gradient: 'from-zumma-green/20' },
            { label: 'Active Holders', value: LIVE_STATS_MOCK.holders, color: 'text-cyan-400', gradient: 'from-cyan-400/20' },
          ].map((stat, i) => (
            <StaggerItem key={stat.label}>
              <GlassCard className="relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className={`font-heading font-bold text-3xl ${stat.color} mb-4`}>
                    {stat.format ? (
                      formatCurrency(stat.value)
                    ) : (
                      <AnimatedCounter end={stat.value} prefix={stat.prefix || ''} />
                    )}
                  </p>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-16 opacity-50 group-hover:opacity-100 transition-opacity">
                  <Line
                    data={{
                      labels: Array(24).fill(''),
                      datasets: [
                        {
                          data: generateMiniChartData(),
                          borderColor: stat.color.replace('text-', ''),
                          borderWidth: 2,
                          backgroundColor: (context) => {
                            const ctx = context.chart.ctx;
                            const gradient = ctx.createLinearGradient(0, 0, 0, 60);
                            gradient.addColorStop(0, stat.color.includes('purple') ? 'rgba(153,69,255,0.2)' : 
                                                     stat.color.includes('gold') ? 'rgba(255,215,0,0.2)' : 
                                                     stat.color.includes('green') ? 'rgba(20,241,149,0.2)' : 'rgba(34,211,238,0.2)');
                            gradient.addColorStop(1, 'rgba(0,0,0,0)');
                            return gradient;
                          },
                          fill: true,
                          tension: 0.4,
                        },
                      ],
                    }}
                    options={chartOptions as any}
                  />
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
