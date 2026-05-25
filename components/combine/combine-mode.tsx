import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

interface Props {
  mode: "burn" | "fuse";
  setMode: (
    mode: "burn" | "fuse"
  ) => void;
}

export default function CombineMode({
  mode,
  setMode,
}: Props) {
  return (
    <div className="space-y-4">

      <div className="flex gap-4">

        <Button
          variant={
            mode === "burn"
              ? "default"
              : "outline"
          }
          onClick={() =>
            setMode("burn")
          }
        >
          Burn & Mint
        </Button>

        <Button
          variant={
            mode === "fuse"
              ? "default"
              : "outline"
          }
          onClick={() =>
            setMode("fuse")
          }
        >
          Fuse
        </Button>

      </div>

      {mode === "burn" ? (

        <div className="bg-red-500/10 border border-red-500 rounded-lg p-4">

          <Badge variant="destructive">
            Warning
          </Badge>

          <p className="mt-2 text-sm">
            Selected cards will be permanently destroyed.
          </p>

        </div>

      ) : (

        <div className="bg-green-500/10 border border-green-500 rounded-lg p-4">

          <Badge className="bg-green-600">
            Safe Mode
          </Badge>

          <p className="mt-2 text-sm">
            Cards can later be unfused by paying a fee.
          </p>

        </div>

      )}

    </div>
  );
}