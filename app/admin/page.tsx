"use client";

import { useAccount } from "wagmi";

import AdminPanel from "@/components/admin-panel";

import {
  contractOwner,
} from "@/lib/mock-data";

export default function AdminPage() {

  const { address } = useAccount();

  const isOwner =
    address?.toLowerCase() ===
    contractOwner.toLowerCase();

  return (
    <main className="p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Admin Panel
        </h1>

        <p className="text-muted-foreground">
          Contract administration dashboard
        </p>
      </div>

      {!isOwner ? (

        <div className="border border-red-500 rounded-lg p-8 text-center">

          <h2 className="text-3xl font-bold text-red-500">
            Access Denied
          </h2>

          <p className="text-muted-foreground mt-2">
            Only contract owner can access this page
          </p>

        </div>

      ) : (

        <AdminPanel />

      )}

    </main>
  );
}