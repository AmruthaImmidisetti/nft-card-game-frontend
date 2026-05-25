import "./globals.css";

import type { Metadata } from "next";

import Web3Provider from "@/providers/web3-provider";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/navbar";

export const metadata: Metadata = {
  title: "NFT Card Game",
  description: "Web3 NFT Card Game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Web3Provider>
          <Toaster richColors />
          <Navbar />
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}