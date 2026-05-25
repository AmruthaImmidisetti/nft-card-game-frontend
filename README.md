# NFT Card Game Frontend

A production-style Web3 frontend application for an NFT Card Game built using Next.js, TypeScript, Wagmi, RainbowKit, Tailwind CSS, and Recharts.

---

# Features

## Wallet Integration
- Connect/disconnect wallet using RainbowKit
- Persistent wallet connection
- ETH balance display
- Network handling

## Dashboard
- NFT card collection display
- Search cards
- Filter by rarity
- Sort by attack/defense/generation
- Statistics panel
- Charts using Recharts
- Skeleton loaders
- Empty states

## Combine System
- Select two NFT cards
- Swap and clear selections
- Burn-and-Mint mode
- Fuse mode
- Live combination preview
- Transaction simulation
- Toast notifications

## Unfuse System
- View fused cards
- Cooldown timer
- Unfuse transaction simulation

## Global Statistics
- Total supply metrics
- Rarity distribution chart
- Element distribution chart
- Leaderboard

## Admin Panel
- Protected admin route
- Batch mint simulation
- Contract event logs

---

# Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- shadcn/ui
- Wagmi
- Viem
- RainbowKit
- Recharts
- Zustand
- Sonner

---

# Project Structure

```bash
frontend/
├── app/
│   ├── dashboard/
│   ├── combine/
│   ├── unfuse/
│   ├── stats/
│   ├── admin/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── cards/
│   ├── combine/
│   ├── dashboard/
│   ├── layout/
│   └── ui/
│
├── hooks/
│   ├── use-player-cards.ts
│   ├── use-combination-preview.ts
│   └── use-transaction-status.ts
│
├── lib/
├── providers/
├── public/
├── types/
├── README.md
└── package.json
```

---

# Environment Variables

Create a `.env.local` file using the values from `.env.example`.

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

---

## 2. Navigate Into Project

```bash
cd frontend
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Start Development Server

```bash
npm run dev
```

---

## 5. Open Application

Visit:

```bash
http://localhost:3000
```

---

# Wallet Setup

Install MetaMask browser extension:

https://metamask.io/

Connect your wallet using the navbar connect button.

---

# Scripts

```bash
npm run dev
```

Starts local development server.

```bash
npm run build
```

Builds production application.

```bash
npm run start
```

Runs production server.

---

# Future Improvements

- Real smart contract integration
- Smart contract ABI generation
- Real blockchain transactions
- NFT metadata storage
- IPFS support
- WalletConnect project integration
- Smart contract event subscriptions

---

# Notes

This project currently uses mock blockchain data and simulated transactions for frontend development and UI testing purposes.

The architecture is designed so mock data can easily be replaced with real smart contract interactions using Wagmi/Viem hooks.

---

# License

MIT
