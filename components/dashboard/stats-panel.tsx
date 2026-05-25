"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { CardData } from "@/types/card";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface Props {
  cards: CardData[];
}

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#eab308",
  "#22c55e",
];

export default function StatsPanel({
  cards,
}: Props) {

  const totalCards = cards.length;

  const highestGeneration =
    Math.max(
      ...cards.map(
        (card) => card.generation
      )
    );

  const rarityMap = new Map();

  cards.forEach((card) => {
    rarityMap.set(
      card.rarity,
      (rarityMap.get(card.rarity) || 0) + 1
    );
  });

  const rarityData = Array.from(
    rarityMap.entries()
  ).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-2">
            Total Cards
          </h2>

          <p className="text-4xl font-bold">
            {totalCards}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-2">
            Highest Generation
          </h2>

          <p className="text-4xl font-bold">
            Gen {highestGeneration}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 h-[300px]">
          <h2 className="text-lg font-semibold mb-4">
            Rarity Breakdown
          </h2>

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <PieChart>

              <Pie
                data={rarityData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {rarityData.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index % COLORS.length
                        ]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

        </CardContent>
      </Card>

    </div>
  );
}