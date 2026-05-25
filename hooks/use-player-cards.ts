import { useEffect, useState } from "react";

import { mockCards } from "@/lib/mock-data";

import { CardData } from "@/types/card";

export function usePlayerCards() {

  const [cards, setCards] =
    useState<CardData[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {

    const fetchCards = async () => {

      try {

        setLoading(true);

        await new Promise((resolve) =>
          setTimeout(resolve, 100)
        );

        setCards(mockCards);

      } catch {

        setError(
          "Failed to fetch cards"
        );

      } finally {

        setLoading(false);

      }
    };

    fetchCards();

  }, []);

  return {
    cards,
    loading,
    error,
  };
}