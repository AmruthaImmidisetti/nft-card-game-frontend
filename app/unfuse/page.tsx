import UnfuseCard from "@/components/unfuse-card";

import { fusedCards } from "@/lib/mock-data";

export default function UnfusePage() {
  return (
    <main className="p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Unfuse Cards
        </h1>

        <p className="text-muted-foreground">
          Manage your fused cards
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {fusedCards.map((card) => (
          <UnfuseCard
            key={card.id}
            card={card}
          />
        ))}

      </div>

    </main>
  );
}