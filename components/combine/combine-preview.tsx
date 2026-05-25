import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { CardData } from "@/types/card";

interface Props {
  card1?: CardData;
  card2?: CardData;
}

export default function CombinePreview({
  card1,
  card2,
}: Props) {

  if (!card1 || !card2) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">
            Select two cards to preview combination
          </p>
        </CardContent>
      </Card>
    );
  }

  const predictedAttack =
    Math.floor(
      (card1.attack + card2.attack) / 2
    ) + 10;

  const predictedDefense =
    Math.floor(
      (card1.defense + card2.defense) / 2
    ) + 10;

  const generation =
    Math.max(
      card1.generation,
      card2.generation
    ) + 1;

  return (
    <Card>

      <CardContent className="p-6 space-y-4">

        <div className="flex items-center justify-between">
          
          <h2 className="text-2xl font-bold">
            Combination Preview
          </h2>

          <Badge>
            Gen {generation}
          </Badge>

        </div>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <p className="text-muted-foreground">
              Predicted Attack
            </p>

            <p className="text-3xl font-bold">
              {predictedAttack}
            </p>
          </div>

          <div>
            <p className="text-muted-foreground">
              Predicted Defense
            </p>

            <p className="text-3xl font-bold">
              {predictedDefense}
            </p>
          </div>

        </div>

        <div className="flex gap-2">

          <Badge variant="secondary">
            {card1.element}
          </Badge>

          <Badge variant="secondary">
            {card2.element}
          </Badge>

        </div>

      </CardContent>

    </Card>
  );
}