export const SITE_CONFIG = {
  name: 'ZummaCoin',
  symbol: 'ZUMMA',
  tagline: 'The Future of Decentralized Finance',
  description: 'ZummaCoin is a next-generation cryptocurrency powering the future of DeFi with staking, governance, NFTs, and a thriving ecosystem.',
  url: 'https://zummacoin.io',
  twitter: 'https://twitter.com/zummacoin',
  telegram: 'https://t.me/zummacoin',
  discord: 'https://discord.gg/zummacoin',
  github: 'https://github.com/zummacoin',
  medium: 'https://medium.com/@zummacoin',
  reddit: 'https://reddit.com/r/zummacoin',
  youtube: 'https://youtube.com/@zummacoin',
};

export const TOKEN_CONFIG = {
  name: 'ZummaCoin',
  symbol: 'ZUMMA',
  decimals: 18,
  totalSupply: '1000000000',
  contractAddress: '0x0000000000000000000000000000000000000000',
  chainId: 56,
  chainName: 'BNB Smart Chain',
  dexUrl: 'https://pancakeswap.finance/swap',
  explorerUrl: 'https://bscscan.com',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Tokenomics', href: '/tokenomics' },
  { label: 'Roadmap', href: '/#roadmap' },
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Staking', href: '/staking' },
  { label: 'NFT', href: '/nft' },
  { label: 'Governance', href: '/governance' },
];

export const TOKENOMICS_DATA = [
  { label: 'Circulating Supply', percentage: 40, amount: '400,000,000', color: '#9945FF' },
  { label: 'Liquidity Pool', percentage: 20, amount: '200,000,000', color: '#FFD700' },
  { label: 'Staking Rewards', percentage: 15, amount: '150,000,000', color: '#14F195' },
  { label: 'Development', percentage: 10, amount: '100,000,000', color: '#FF6B6B' },
  { label: 'Marketing', percentage: 8, amount: '80,000,000', color: '#4ECDC4' },
  { label: 'Treasury', percentage: 5, amount: '50,000,000', color: '#A78BFA' },
  { label: 'Burned', percentage: 2, amount: '20,000,000', color: '#F97316' },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    quarter: 'Q1 2025',
    status: 'completed' as const,
    progress: 100,
    items: [
      'Token smart contract development',
      'Security audit by CertiK',
      'Website launch',
      'Community building (Twitter, Telegram, Discord)',
      'Initial DEX offering on PancakeSwap',
      'CoinGecko & CoinMarketCap listing',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Growth',
    quarter: 'Q2 2025',
    status: 'completed' as const,
    progress: 100,
    items: [
      'Staking platform launch',
      'Partnership announcements',
      'CEX listing campaigns',
      'Influencer marketing',
      'Mobile wallet integration',
      '10,000 holders milestone',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Expansion',
    quarter: 'Q3 2025',
    status: 'in-progress' as const,
    progress: 65,
    items: [
      'NFT collection launch',
      'DAO governance implementation',
      'Cross-chain bridge (ETH, MATIC)',
      'Airdrop campaign',
      'DeFi yield aggregation',
      'Major CEX listing',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Dominance',
    quarter: 'Q4 2025',
    status: 'upcoming' as const,
    progress: 0,
    items: [
      'ZummaPay merchant integration',
      'Mobile app launch (iOS & Android)',
      'Metaverse integration',
      'Real-world utility partnerships',
      'Institutional partnerships',
      '100,000 holders milestone',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Beyond',
    quarter: 'Q1 2026',
    status: 'upcoming' as const,
    progress: 0,
    items: [
      'ZummaChain Layer-2 development',
      'AI-powered trading tools',
      'Decentralized identity (DID)',
      'Global payment network',
      'ZummaVerse launch',
      '1,000,000 holders target',
    ],
  },
];

export const FEATURES = [
  {
    icon: 'shield',
    title: 'Battle-Tested Security',
    description: 'Audited by CertiK with multi-sig treasury, anti-whale mechanics, and renounced ownership for maximum security.',
  },
  {
    icon: 'chart',
    title: 'Deflationary Tokenomics',
    description: 'Auto-burn mechanism reduces supply with every transaction, increasing scarcity and long-term value.',
  },
  {
    icon: 'stake',
    title: 'High-Yield Staking',
    description: 'Earn up to 120% APR by staking your ZUMMA tokens with flexible and locked staking options.',
  },
  {
    icon: 'governance',
    title: 'DAO Governance',
    description: 'Shape the future of ZummaCoin through community-driven proposals and on-chain voting.',
  },
  {
    icon: 'nft',
    title: 'Exclusive NFTs',
    description: 'Collect and trade unique ZummaCoin NFTs with real utility, staking boosts, and governance power.',
  },
  {
    icon: 'crosschain',
    title: 'Cross-Chain Ready',
    description: 'Seamlessly bridge your tokens across Ethereum, Polygon, and BNB Chain ecosystems.',
  },
  {
    icon: 'community',
    title: 'Vibrant Community',
    description: 'Join 50,000+ holders in our thriving global community across Telegram, Discord, and Twitter.',
  },
  {
    icon: 'reward',
    title: 'Airdrop Rewards',
    description: 'Complete tasks, refer friends, and claim daily rewards through our airdrop campaign.',
  },
];

export const FAQ_DATA = [
  {
    question: 'What is ZummaCoin?',
    answer: 'ZummaCoin (ZUMMA) is a next-generation BEP-20 token on BNB Smart Chain, designed to power a complete DeFi ecosystem including staking, governance, NFTs, and cross-chain interoperability.',
  },
  {
    question: 'How do I buy ZummaCoin?',
    answer: 'You can buy ZummaCoin on PancakeSwap by connecting your wallet (MetaMask, Trust Wallet, etc.), swapping BNB for ZUMMA using our contract address. You can also use our built-in swap widget on the Buy page.',
  },
  {
    question: 'Is ZummaCoin audited?',
    answer: 'Yes, ZummaCoin has been fully audited by CertiK, one of the leading blockchain security firms. The audit report is publicly available and covers all smart contract functions.',
  },
  {
    question: 'What is the total supply?',
    answer: 'The total supply of ZummaCoin is 1,000,000,000 (1 billion) tokens. With our auto-burn mechanism, the circulating supply decreases with every transaction.',
  },
  {
    question: 'How does staking work?',
    answer: 'You can stake your ZUMMA tokens to earn passive rewards. We offer flexible staking (withdraw anytime) and locked staking (30/60/90 days) with APR up to 120%. Rewards are distributed in ZUMMA tokens.',
  },
  {
    question: 'What are ZummaCoin NFTs?',
    answer: 'ZummaCoin NFTs are exclusive digital collectibles that provide real utility — including staking multipliers, governance voting boosts, and access to exclusive community events.',
  },
  {
    question: 'How do I participate in governance?',
    answer: 'Hold ZUMMA tokens to gain voting power. Visit the Governance page to view active proposals, create new proposals, and cast your votes on-chain.',
  },
  {
    question: 'Is there a referral program?',
    answer: 'Yes! Our airdrop campaign includes a referral system. Share your unique referral link and earn ZUMMA tokens for every friend who joins and completes tasks.',
  },
];

export const PARTNERS = [
  { name: 'PancakeSwap', category: 'DEX' },
  { name: 'CertiK', category: 'Security' },
  { name: 'CoinGecko', category: 'Data' },
  { name: 'CoinMarketCap', category: 'Data' },
  { name: 'DexTools', category: 'Analytics' },
  { name: 'BscScan', category: 'Explorer' },
];

export const LIVE_STATS_MOCK = {
  price: 0.00234,
  priceChange24h: 12.5,
  marketCap: 2340000,
  volume24h: 567000,
  holders: 52847,
  totalTransactions: 1284567,
  burned: 20000000,
  circulatingSupply: 400000000,
  liquidity: 1250000,
};

export const STAKING_POOLS = [
  {
    id: 'flexible',
    name: 'Flexible Staking',
    apr: 45,
    lockPeriod: 0,
    minStake: 1000,
    totalStaked: '12,500,000',
    description: 'Stake and unstake anytime with no lock period.',
  },
  {
    id: 'locked-30',
    name: '30-Day Lock',
    apr: 75,
    lockPeriod: 30,
    minStake: 5000,
    totalStaked: '28,000,000',
    description: 'Lock for 30 days for enhanced rewards.',
  },
  {
    id: 'locked-60',
    name: '60-Day Lock',
    apr: 100,
    lockPeriod: 60,
    minStake: 10000,
    totalStaked: '45,000,000',
    description: 'Lock for 60 days for premium rewards.',
  },
  {
    id: 'locked-90',
    name: '90-Day Lock',
    apr: 120,
    lockPeriod: 90,
    minStake: 25000,
    totalStaked: '67,000,000',
    description: 'Maximum lock period for the highest rewards.',
  },
];

export const AIRDROP_TASKS = [
  { id: 'twitter-follow', platform: 'Twitter', task: 'Follow @ZummaCoin on Twitter', points: 100, icon: 'twitter' },
  { id: 'twitter-retweet', platform: 'Twitter', task: 'Retweet our pinned post', points: 50, icon: 'twitter' },
  { id: 'twitter-tweet', platform: 'Twitter', task: 'Tweet about ZummaCoin with #ZummaCoin', points: 75, icon: 'twitter' },
  { id: 'telegram-join', platform: 'Telegram', task: 'Join our Telegram community', points: 100, icon: 'telegram' },
  { id: 'discord-join', platform: 'Discord', task: 'Join our Discord server', points: 100, icon: 'discord' },
  { id: 'discord-intro', platform: 'Discord', task: 'Introduce yourself in #introductions', points: 50, icon: 'discord' },
];
