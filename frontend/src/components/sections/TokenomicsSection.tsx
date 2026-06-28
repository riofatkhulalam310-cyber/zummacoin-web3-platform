'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations/ScrollReveal';
import { TOKENOMICS_DATA } from '@/lib/constants';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { GlowButton } from '@/components/ui/GlowButton';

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
  maintainAspectRatio: true,
  cutout: '65%',
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(15, 15, 26, 0.95)',
      titleColor: '#fff',
      bodyColor: '#94A3B8',
      borderColor: 'rgba(153, 69, 255, 0.3)',
      borderWidth: 1,
      cornerRadius: 12,
      padding: 12,
      titleFont: { family: 'Orbitron', size: 13, weight: 700 as const },
      bodyFont: { family: 'Inter', size: 12 },
      callbacks: {
        label: (ctx: { label?: string; parsed?: number }) => ` ${ctx.label}: ${ctx.parsed}%`,
      },
    },
  },
};

export function TokenomicsSection() {
  return (
    <section id="tokenomics" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-zumma-gold/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          title="Tokenomics"
          subtitle="A carefully designed token distribution model built for long-term sustainability and growth."
          gradient="gold"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Chart */}
          <ScrollReveal direction="left">
            <div className="relative max-w-md mx-auto">
              <div className="relative">
                <Doughnut data={chartData} options={chartOptions} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-heading font-bold text-2xl sm:text-3xl gradient-text-gold">1B</p>
                    <p className="text-zumma-text-muted text-xs uppercase tracking-wider">Total Supply</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Distribution */}
          <StaggerContainer className="space-y-4" stagger={0.08}>
            {TOKENOMICS_DATA.map((item) => (
              <StaggerItem key={item.label}>
                <GlassCard padding="p-4" className="flex items-center gap-4">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{item.label}</span>
                      <span className="font-heading font-bold text-sm" style={{ color: item.color }}>
                        {item.percentage}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-zumma-dark rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${item.percentage * 2}%`,
                          backgroundColor: item.color,
                          maxWidth: '100%',
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-zumma-text-muted text-xs font-mono whitespace-nowrap">
                    {item.amount}
                  </span>
                </GlassCard>
              </StaggerItem>
            ))}

            <div className="pt-4">
              <GlowButton variant="outline" href="/tokenomics" className="w-full">
                View Full Tokenomics
              </GlowButton>
            </div>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
