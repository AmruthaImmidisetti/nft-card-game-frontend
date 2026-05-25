"use client";

import { useMemo, useState } from "react";

import NFTCard from "@/components/cards/nft-card";

import SearchBar from "@/components/dashboard/search-bar";
import { usePlayerCards } from "@/hooks/use-player-cards";
import FilterBar from "@/components/dashboard/filter-bar";
import CardSkeleton from "@/components/cards/card-skeleton";
// import { mockCards } from "@/lib/mock-data";
import StatsPanel from "@/components/dashboard/stats-panel";
export default function DashboardPage() {

  const [search, setSearch] = useState("");

  const [rarity, setRarity] =
    useState("All");

  const [sort, setSort] =
    useState("attack");
const {
  cards,
  loading,
  error,
} = usePlayerCards();

  const filteredCards = useMemo(() => {

    let filtered = [...cards];

    if (rarity !== "All") {
      filtered = filtered.filter(
        (card) =>
          card.rarity === rarity
      );
    }

    if (search) {
      filtered = filtered.filter(
        (card) =>
          card.name
            .toLowerCase()
            .includes(
              search.toLowerCase()
            )
      );
    }

    filtered.sort((a, b) => {
      if (sort === "attack") {
        return b.attack - a.attack;
      }

      if (sort === "defense") {
        return b.defense - a.defense;
      }

      return (
        b.generation - a.generation
      );
    });

    return filtered;

  }, [cards, search, rarity, sort]);


 if (loading) {
  return (
    <main className="p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          My Collection
        </h1>

        <p className="text-muted-foreground">
          Loading your NFT cards...
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {Array.from({ length: 6 }).map(
          (_, index) => (
            <CardSkeleton
              key={index}
            />
          )
        )}

      </div>

    </main>
  );
}

if (error) {
  return (
    <main className="p-8 flex items-center justify-center min-h-[60vh]">

      <div className="border border-red-500 rounded-lg p-8 text-center">

        <h2 className="text-3xl font-bold text-red-500">
          Error
        </h2>

        <p className="mt-2 text-muted-foreground">
          {error}
        </p>

      </div>

    </main>
  );
}

  return (
    <main className="p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          My Collection
        </h1>

        <p className="text-muted-foreground">
          Manage your NFT cards
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between">
        
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <FilterBar
          rarity={rarity}
          setRarity={setRarity}
          sort={sort}
          setSort={setSort}
        />
      </div>
      <StatsPanel cards={filteredCards} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredCards.length === 0 ? (

  <div className="col-span-full border rounded-lg p-12 text-center">

    <h2 className="text-2xl font-bold">
      No Cards Found
    </h2>

    <p className="text-muted-foreground mt-2">
      Try adjusting your filters or search
    </p>

  </div>

) : (

  filteredCards.map((card) => (
    <NFTCard
      key={card.id}
      card={card}
    />
  ))

)}

      </div>

    </main>
  );
}