import { useMemo } from "react";

import { CardData } from "@/types/card";

export function useCombinationPreview(
  card1?: CardData,
  card2?: CardData
) {

  return useMemo(() => {

    if (!card1 || !card2) {
      return null;
    }

    return {
      attack:
        Math.floor(
          (
            card1.attack +
            card2.attack
          ) / 2
        ) + 10,

      defense:
        Math.floor(
          (
            card1.defense +
            card2.defense
          ) / 2
        ) + 10,

      generation:
        Math.max(
          card1.generation,
          card2.generation
        ) + 1,
    };

  }, [card1, card2]);
}