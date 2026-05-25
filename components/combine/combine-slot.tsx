import { CardData } from "@/types/card";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface Props {
  card?: CardData;
  label: string;
}

export default function CombineSlot({
  card,
  label,
}: Props) {
  return (
    <Card className="h-64 flex items-center justify-center border-dashed border-2">

      <CardContent className="text-center">

        {card ? (
          <div className="space-y-2">
            <h2 className="text-xl font-bold">
              {card.name}
            </h2>

            <p>
              {card.element}
            </p>

            <p>
              ATK: {card.attack}
            </p>

            <p>
              DEF: {card.defense}
            </p>
          </div>
        ) : (
          <p className="text-muted-foreground">
            {label}
          </p>
        )}

      </CardContent>

    </Card>
  );
}