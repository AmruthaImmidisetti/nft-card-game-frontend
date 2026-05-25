import StatsDashboard from "@/components/stats-dashboard";

export default function StatsPage() {
  return (
    <main className="p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Game Statistics
        </h1>

        <p className="text-muted-foreground">
          Global NFT economy overview
        </p>
      </div>

      <StatsDashboard />

    </main>
  );
}