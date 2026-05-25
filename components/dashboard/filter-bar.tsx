"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Props {
  rarity: string;
  setRarity: (value: string) => void;

  sort: string;
  setSort: (value: string) => void;
}

export default function FilterBar({
  rarity,
  setRarity,
  sort,
  setSort,
}: Props) {
  return (
    <div className="flex gap-4 flex-wrap">
      
      <Select
        value={rarity}
        onValueChange={setRarity}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Filter Rarity" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="All">
            All
          </SelectItem>

          <SelectItem value="Common">
            Common
          </SelectItem>

          <SelectItem value="Rare">
            Rare
          </SelectItem>

          <SelectItem value="Epic">
            Epic
          </SelectItem>

          <SelectItem value="Legendary">
            Legendary
          </SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={sort}
        onValueChange={setSort}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Sort By" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="attack">
            Attack
          </SelectItem>

          <SelectItem value="defense">
            Defense
          </SelectItem>

          <SelectItem value="generation">
            Generation
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}