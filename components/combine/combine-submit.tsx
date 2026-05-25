"use client";

import { useState } from "react";

import { toast } from "sonner";

import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  disabled: boolean;
  mode: "burn" | "fuse";
}

export default function CombineSubmit({
  disabled,
  mode,
}: Props) {

  const [loading, setLoading] =
    useState(false);

  const handleCombine = async () => {

    try {

      setLoading(true);

      toast.loading(
        "Submitting transaction..."
      );

      await new Promise((resolve) =>
        setTimeout(resolve, 2500)
      );

      toast.dismiss();

      toast.success(
        mode === "burn"
          ? "Cards combined successfully!"
          : "Cards fused successfully!"
      );

    } catch {

      toast.dismiss();

      toast.error(
        "Transaction failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <Button
      disabled={disabled || loading}
      onClick={handleCombine}
      className="w-full h-12 text-lg"
    >

      {loading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="animate-spin h-5 w-5" />
          Processing...
        </div>
      ) : (
        <>
          {mode === "burn"
            ? "Combine Cards"
            : "Fuse Cards"}
        </>
      )}

    </Button>
  );
}