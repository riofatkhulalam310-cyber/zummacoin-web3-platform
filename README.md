# ZummaCoin — World-Class Web3 Full-Stack Platform 🚀

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Three.js](https://img.shields.io/badge/Three.js-3D-white?style=for-the-badge&logo=three.js)
![Web3](https://img.shields.io/badge/Web3-RainbowKit-purple?style=for-the-badge)

ZummaCoin is a production-ready, premium Web3 platform featuring a **cyberpunk-luxury aesthetic** with dark mode, 3D animations, blockchain integrations, and a complete decentralized finance ecosystem interface.

## ✨ Key Features

- **Immersive 3D Experience**: Integrated Three.js and `@react-three/fiber` for interactive 3D particle fields and floating 3D coin models.
- **Modern UI/UX**: Glassmorphism design, custom glow effects, and smooth scroll animations powered by Framer Motion.
- **Web3 Integration**: Seamless wallet connection using RainbowKit, Wagmi, and Viem for BNB Smart Chain (BSC).
- **Data Visualization**: Real-time interactive charts for tokenomics and price history using Chart.js.
- **Performance Optimized**: Built with Next.js 15 App Router and Turbopack for lightning-fast rendering and SEO optimization.
- **Fully Responsive**: Flawless experience across all devices (Mobile, Tablet, Desktop).

## 📊 Pages Included

1. **Landing Page**: 14+ sections including 3D Hero, Live Stats, Roadmap, Features, Ecosystem, and more.
2. **Dashboard**: Analytics dashboard with simulated real-time price charts and transaction feeds.
3. **Swap / Buy**: Interactive DEX interface for swapping BNB to ZUMMA.
4. **Staking**: Flexible and locked staking pool interface with APR tracking.
5. **Airdrop**: Reward tracking, referral generation, and social tasks system.
6. **NFT Collection**: Genesis NFT minting interface with a 3D mystery box and gallery.
7. **Governance (DAO)**: Voting power display and active/passed proposals interface.
8. **Tokenomics**: Advanced breakdown with interactive doughnut charts.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion, GSAP
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Web3 / Blockchain**: RainbowKit, Wagmi, Ethers.js
- **Charts**: Chart.js, react-chartjs-2
- **Icons**: React Icons

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

Ensure you have **Node.js 20.9+** installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/zummacoin-web3.git
   cd zummacoin-web3/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add your WalletConnect Project ID:
   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
   ```
   *(You can get a free project ID at [WalletConnect Cloud](https://cloud.walletconnect.com/))*

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Design System

The platform uses a custom design system centered around a dark cyberpunk theme:
- **Primary Colors**: Deep Purple (`#9945FF`), Premium Gold (`#FFD700`), Cyber Green (`#14F195`)
- **Typography**: Orbitron (Headings) & Inter (Body)
- **Components**: Reusable `GlassCard`, `GlowButton`, and `ScrollReveal` wrappers for consistent aesthetics.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
