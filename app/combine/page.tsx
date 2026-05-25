"use client";

import { useState } from "react";

import NFTCard from "@/components/cards/nft-card";

import CombineSlot from "@/components/combine/combine-slot";

import CombineActions from "@/components/combine/combine-actions";

import { mockCards } from "@/lib/mock-data";

import { CardData } from "@/types/card";
import CombinePreview from "@/components/combine/combine-preview";
import CombineSubmit from "@/components/combine/combine-submit";
import CombineMode from "@/components/combine/combine-mode";
export default function CombinePage() {

  const [card1, setCard1] =
    useState<CardData | undefined>();

  const [card2, setCard2] =
    useState<CardData | undefined>();

  const [mode, setMode] =
  useState<"burn" | "fuse">(
    "burn"
  );

  const handleSelect = (
    card: CardData
  ) => {

    if (!card1) {
      setCard1(card);
      return;
    }

    if (!card2) {
      setCard2(card);
      return;
    }
  };

  const handleSwap = () => {
    setCard1(card2);
    setCard2(card1);
  };

  const handleClear = () => {
    setCard1(undefined);
    setCard2(undefined);
  };

  return (
    <main className="p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Combine Cards
        </h1>

        <p className="text-muted-foreground">
          Select two cards to combine
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <CombineSlot
          card={card1}
          label="Select First Card"
        />

        <CombineSlot
          card={card2}
          label="Select Second Card"
        />

      </div>

      <CombineActions
        onSwap={handleSwap}
        onClear={handleClear}
      />
      <CombineMode
        mode={mode}
        setMode={setMode}
       />
       <CombinePreview
        card1={card1}
        card2={card2}
        />
        <CombineSubmit
  disabled={!card1 || !card2}
  mode={mode}
/>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {mockCards.map((card) => (

          <NFTCard
            key={card.id}
            card={card}
            onClick={() =>
              handleSelect(card)
            }
            selected={
              card1?.id === card.id ||
              card2?.id === card.id
            }
          />

        ))}

      </div>

    </main>
  );
}