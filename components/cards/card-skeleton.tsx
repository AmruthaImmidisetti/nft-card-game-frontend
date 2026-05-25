import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Skeleton } from "@/components/ui/skeleton";

export default function CardSkeleton() {
  return (
    <Card className="overflow-hidden">

      <Skeleton className="h-52 w-full" />

      <CardContent className="p-4 space-y-4">

        <Skeleton className="h-6 w-2/3" />

        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-20" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>

      </CardContent>

    </Card>
  );
}