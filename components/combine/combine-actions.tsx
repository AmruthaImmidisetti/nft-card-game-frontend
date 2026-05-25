import { Button } from "@/components/ui/button";

interface Props {
  onSwap: () => void;
  onClear: () => void;
}

export default function CombineActions({
  onSwap,
  onClear,
}: Props) {
  return (
    <div className="flex gap-4">

      <Button onClick={onSwap}>
        Swap
      </Button>

      <Button
        variant="destructive"
        onClick={onClear}
      >
        Clear
      </Button>

    </div>
  );
}