"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { gameStats } from "@/lib/mock-data";

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#22c55e",
  "#eab308",
];

export default function StatsDashboard() {
  return (
    <div className="space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <Card>
          <CardContent className="p-6">
            <h2 className="text-muted-foreground">
              Total Supply
            </h2>

            <p className="text-4xl font-bold">
              {gameStats.totalSupply}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-muted-foreground">
              Gen 5 Cards
            </h2>

            <p className="text-4xl font-bold">
              {gameStats.gen5Count}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-muted-foreground">
              Total Combines
            </h2>

            <p className="text-4xl font-bold">
              {gameStats.totalCombinations}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-muted-foreground">
              Fuse Operations
            </h2>

            <p className="text-4xl font-bold">
              {gameStats.fuseCount}
            </p>
          </CardContent>
        </Card>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <Card>
          <CardContent className="p-6 h-[400px]">

            <h2 className="text-2xl font-bold mb-6">
              Rarity Distribution
            </h2>

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                  data={
                    gameStats.rarityDistribution
                  }
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  label
                >

                  {gameStats.rarityDistribution.map(
                    (_, index) => (
                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index %
                              COLORS.length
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

        <Card>
          <CardContent className="p-6 h-[400px]">

            <h2 className="text-2xl font-bold mb-6">
              Element Distribution
            </h2>

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart
                data={
                  gameStats.elementDistribution
                }
              >

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="value" />

              </BarChart>

            </ResponsiveContainer>

          </CardContent>
        </Card>

      </div>

      <Card>

        <CardContent className="p-6">

          <h2 className="text-2xl font-bold mb-6">
            Top Players
          </h2>

          <div className="space-y-4">

            {gameStats.leaderboard.map(
              (player, index) => (

                <div
                  key={index}
                  className="flex items-center justify-between border-b pb-3"
                >

                  <div className="flex items-center gap-4">

                    <div className="text-xl font-bold">
                      #{index + 1}
                    </div>

                    <p>
                      {player.address}
                    </p>

                  </div>

                  <p className="font-bold">
                    {player.combinations}
                    {" "}
                    Combines
                  </p>

                </div>
              )
            )}

          </div>

        </CardContent>

      </Card>

    </div>
  );
}