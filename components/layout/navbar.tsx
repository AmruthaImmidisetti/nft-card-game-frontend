"use client";

import Link from "next/link";

import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Navbar() {
  return (
    <nav className="border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold">
          NFT Game
        </h1>

        <div className="flex items-center gap-6">
          <Link href="/">Home</Link>

          <Link href="/dashboard">
            Dashboard
          </Link>

          <Link href="/combine">
            Combine
          </Link>

          <Link href="/unfuse">
            Unfuse
          </Link>

          <Link href="/stats">
            Stats
          </Link>

          <Link href="/admin">
            Admin
          </Link>

          <ConnectButton />
        </div>
      </div>
    </nav>
  );
}