"use client";

import { useEffect, useState } from "react";

import { toast } from "sonner";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

interface Props {
  card: {
    id: number;
    name: string;
    parent1: number;
    parent2: number;
    attack: number;
    defense: number;
    generation: number;
    cooldownEndsAt: number;
  };
}

export default function UnfuseCard({
  card,
}: Props) {

  const [timeLeft, setTimeLeft] =
    useState(0);

  useEffect(() => {

    const interval =
      setInterval(() => {

        const remaining =
          card.cooldownEndsAt -
          Date.now();

        setTimeLeft(
          Math.max(0, remaining)
        );

      }, 1000);

    return () =>
      clearInterval(interval);

  }, [card.cooldownEndsAt]);

  const canUnfuse =
    timeLeft <= 0;

  const minutes =
    Math.floor(
      timeLeft / 1000 / 60
    );

  const seconds =
    Math.floor(
      (timeLeft / 1000) % 60
    );

  const handleUnfuse = async () => {

    toast.loading(
      "Unfusing card..."
    );

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    toast.dismiss();

    toast.success(
      "Card unfused successfully!"
    );
  };

  return (
    <Card>

      <CardContent className="p-6 space-y-4">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold">
              {card.name}
            </h2>

            <p className="text-muted-foreground">
              Gen {card.generation}
            </p>
          </div>

          <div className="text-right">
            <p>
              Parent Cards
            </p>

            <p className="font-bold">
              #{card.parent1} + #{card.parent2}
            </p>
          </div>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <p className="text-muted-foreground">
              Attack
            </p>

            <p className="text-2xl font-bold">
              {card.attack}
            </p>
          </div>

          <div>
            <p className="text-muted-foreground">
              Defense
            </p>

            <p className="text-2xl font-bold">
              {card.defense}
            </p>
          </div>

        </div>

        <div className="space-y-2">

          <p>
            Unfuse Fee: 0.01 ETH
          </p>

          {canUnfuse ? (

            <p className="text-green-500 font-semibold">
              Ready to unfuse
            </p>

          ) : (

            <p className="text-yellow-500 font-semibold">

              Cooldown:
              {" "}
              {minutes}m {seconds}s

            </p>

          )}

        </div>

        <Button
          disabled={!canUnfuse}
          onClick={handleUnfuse}
          className="w-full"
        >
          Unfuse Card
        </Button>

      </CardContent>

    </Card>
  );
}