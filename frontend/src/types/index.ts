export type RoadmapStatus = 'completed' | 'in-progress' | 'upcoming';

export interface RoadmapPhase {
  phase: string;
  title: string;
  quarter: string;
  status: RoadmapStatus;
  progress: number;
  items: string[];
}

export interface TokenomicsItem {
  label: string;
  percentage: number;
  amount: string;
  color: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Partner {
  name: string;
  category: string;
}

export interface StakingPool {
  id: string;
  name: string;
  apr: number;
  lockPeriod: number;
  minStake: number;
  totalStaked: string;
  description: string;
}

export interface AirdropTask {
  id: string;
  platform: string;
  task: string;
  points: number;
  icon: string;
}

export interface LiveStats {
  price: number;
  priceChange24h: number;
  marketCap: number;
  volume24h: number;
  holders: number;
  totalTransactions: number;
  burned: number;
  circulatingSupply: number;
  liquidity: number;
}

export interface NFTItem {
  id: number;
  name: string;
  image: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  price: string;
  minted: boolean;
}

export interface Proposal {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'passed' | 'rejected' | 'pending';
  votesFor: number;
  votesAgainst: number;
  votesAbstain: number;
  endDate: string;
  creator: string;
}

export interface Transaction {
  hash: string;
  type: 'buy' | 'sell' | 'transfer' | 'burn';
  amount: string;
  from: string;
  to: string;
  timestamp: number;
  value: string;
}
