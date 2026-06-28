'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { LIVE_STATS_MOCK } from '@/lib/constants';
import { formatCurrency, formatNumber } from '@/lib/utils';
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
import { FiTrendingUp, FiActivity, FiUsers, FiDollarSign } from 'react-icons/fi';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

// Generate dummy data for the main chart
const generateChartData = () => {
  const data = [];
  let price = 0.002;
  for (let i = 0; i < 30; i++) {
    price = price + (Math.random() - 0.45) * 0.0002;
    data.push(price);
  }
  return data;
};

const chartData = {
  labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
  datasets: [
    {
      label: 'Price (USD)',
      data: generateChartData(),
      borderColor: '#9945FF',
      backgroundColor: 'rgba(153, 69, 255, 0.1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 6,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      mode: 'index' as const,
      intersect: false,
      backgroundColor: 'rgba(15, 15, 26, 0.9)',
      titleColor: '#fff',
      bodyColor: '#14F195',
      borderColor: 'rgba(153, 69, 255, 0.3)',
      borderWidth: 1,
      padding: 12,
    },
  },
  scales: {
    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748B' } },
    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748B' } },
  },
  interaction: { mode: 'nearest' as const, axis: 'x' as const, intersect: false },
};

const recentTransactions = Array.from({ length: 8 }).map((_, i) => ({
  hash: `0x${Math.random().toString(16).slice(2, 10)}...`,
  type: Math.random() > 0.5 ? 'Buy' : 'Sell',
  amount: Math.floor(Math.random() * 50000) + 1000,
  time: `${Math.floor(Math.random() * 60)} mins ago`,
}));

export default function DashboardPage() {
  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-zumma-purple/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            title="Analytics Dashboard"
            subtitle="Real-time insights into the ZummaCoin network."
            gradient="main"
            align="left"
            className="mb-0"
          />
          <div className="mt-4 md:mt-0 flex gap-2">
            {['1H', '24H', '7D', '30D', 'ALL'].map((tf) => (
              <button key={tf} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tf === '30D' ? 'bg-zumma-purple text-white' : 'bg-zumma-card border border-zumma-border text-zumma-text-dim hover:text-white'}`}>
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard padding="p-6" glow="purple">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-zumma-purple/20">
                <FiDollarSign className="w-5 h-5 text-zumma-purple" />
              </div>
              <span className="text-zumma-green text-sm font-medium flex items-center gap-1">
                <FiTrendingUp /> +12.5%
              </span>
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-1">Current Price</p>
            <p className="font-heading font-bold text-3xl">{formatCurrency(LIVE_STATS_MOCK.price, 5)}</p>
          </GlassCard>

          <GlassCard padding="p-6" glow="gold">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-zumma-gold/20">
                <FiActivity className="w-5 h-5 text-zumma-gold" />
              </div>
              <span className="text-zumma-green text-sm font-medium flex items-center gap-1">
                <FiTrendingUp /> +5.2%
              </span>
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-1">Market Cap</p>
            <p className="font-heading font-bold text-3xl">{formatCurrency(LIVE_STATS_MOCK.marketCap)}</p>
          </GlassCard>

          <GlassCard padding="p-6" glow="green">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-zumma-green/20">
                <FiActivity className="w-5 h-5 text-zumma-green" />
              </div>
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-1">24h Volume</p>
            <p className="font-heading font-bold text-3xl">{formatCurrency(LIVE_STATS_MOCK.volume24h)}</p>
          </GlassCard>

          <GlassCard padding="p-6" glow="purple">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-cyan-500/20">
                <FiUsers className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-zumma-green text-sm font-medium flex items-center gap-1">
                <FiTrendingUp /> +124
              </span>
            </div>
            <p className="text-zumma-text-muted text-sm uppercase tracking-wider mb-1">Total Holders</p>
            <p className="font-heading font-bold text-3xl">{formatNumber(LIVE_STATS_MOCK.holders)}</p>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <div className="lg:col-span-2">
            <GlassCard className="h-[400px] p-6">
              <h3 className="font-heading font-semibold text-lg mb-6">Price History</h3>
              <div className="w-full h-[300px]">
                <Line data={chartData} options={chartOptions as any} />
              </div>
            </GlassCard>
          </div>

          {/* Recent Transactions */}
          <div>
            <GlassCard className="h-[400px] flex flex-col p-0 overflow-hidden">
              <div className="p-6 border-b border-zumma-border">
                <h3 className="font-heading font-semibold text-lg">Recent Transactions</h3>
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                {recentTransactions.map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-xl transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${tx.type === 'Buy' ? 'bg-zumma-green/20 text-zumma-green' : 'bg-red-500/20 text-red-500'}`}>
                        {tx.type === 'Buy' ? 'B' : 'S'}
                      </div>
                      <div>
                        <p className="font-mono text-sm text-zumma-text">{tx.hash}</p>
                        <p className="text-xs text-zumma-text-muted mt-1">{tx.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-heading font-medium text-sm">{formatNumber(tx.amount)} ZUMMA</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
