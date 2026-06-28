export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatNumber(num: number, decimals = 2): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(decimals)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(decimals)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(decimals)}K`;
  return num.toFixed(decimals);
}

export function formatCurrency(num: number, decimals = 2): string {
  return `$${formatNumber(num, decimals)}`;
}

export function formatTokenAmount(amount: string | number, decimals = 4): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function formatPercentage(num: number, decimals = 2): string {
  const prefix = num >= 0 ? '+' : '';
  return `${prefix}${num.toFixed(decimals)}%`;
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getTimeRemaining(targetDate: string | Date): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
} {
  const total = new Date(targetDate).getTime() - Date.now();
  return {
    total,
    days: Math.max(0, Math.floor(total / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((total / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((total / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((total / 1000) % 60)),
  };
}

export function generateRandomPrice(base: number, variance: number): number {
  return base + (Math.random() - 0.5) * 2 * variance;
}

export function generateChartData(points: number, basePrice: number): { labels: string[]; data: number[] } {
  const labels: string[] = [];
  const data: number[] = [];
  let price = basePrice;
  const now = Date.now();

  for (let i = points; i >= 0; i--) {
    const time = new Date(now - i * 3600000);
    labels.push(time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    price = price + (Math.random() - 0.48) * price * 0.02;
    data.push(Math.max(0.0001, price));
  }

  return { labels, data };
}
