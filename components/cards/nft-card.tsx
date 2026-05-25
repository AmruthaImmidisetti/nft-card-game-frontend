import Image from "next/image";

import { CardData } from "@/types/card";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

interface Props {
  card: CardData;
  selected?: boolean;
  onClick?: () => void;
}

const rarityColors = {
  Common: "border-gray-400",
  Rare: "border-blue-500",
  Epic: "border-purple-500",
  Legendary: "border-yellow-500",
};

export default function NFTCard({
  card,
  selected,
  onClick,
}: Props) {
  return (
    <Card
  onClick={onClick}
  className={`
    overflow-hidden
    border-2
    transition-all
    hover:scale-105
    cursor-pointer

    ${rarityColors[card.rarity]}

    ${
      selected
        ? "ring-4 ring-primary"
        : ""
    }
  `}
>
      <div className="relative h-52 w-full">
        <Image
          src={card.image}
          alt={card.name}
          fill
          className="object-cover"
        />
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">
            {card.name}
          </h2>

          <Badge>
            Gen {card.generation}
          </Badge>
        </div>

        <div className="flex gap-2">
          <Badge variant="secondary">
            {card.element}
          </Badge>

          <Badge variant="outline">
            {card.rarity}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground">
              Attack
            </p>

            <p className="font-bold">
              {card.attack}
            </p>
          </div>

          <div>
            <p className="text-muted-foreground">
              Defense
            </p>

            <p className="font-bold">
              {card.defense}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          {card.fused && (
            <Badge className="bg-green-600">
              Fused
            </Badge>
          )}

          {card.locked && (
            <Badge variant="destructive">
              Locked
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}