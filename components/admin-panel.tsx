"use client";

import { useState } from "react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import { toast } from "sonner";

import {
  contractEvents,
} from "@/lib/mock-data";

export default function AdminPanel() {

  const [cardName, setCardName] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const handleMint = async () => {

    toast.loading(
      "Minting cards..."
    );

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    toast.dismiss();

    toast.success(
      `${quantity} ${cardName} cards minted`
    );

    setCardName("");

    setQuantity("");
  };

  return (
    <div className="space-y-8">

      <Card>

        <CardContent className="p-6 space-y-4">

          <h2 className="text-2xl font-bold">
            Batch Mint Cards
          </h2>

          <Input
            placeholder="Card Name"
            value={cardName}
            onChange={(e) =>
              setCardName(
                e.target.value
              )
            }
          />

          <Input
            placeholder="Quantity"
            type="number"
            value={quantity}
            onChange={(e) =>
              setQuantity(
                e.target.value
              )
            }
          />

          <Button
            onClick={handleMint}
            className="w-full"
          >
            Mint Cards
          </Button>

        </CardContent>

      </Card>

      <Card>

        <CardContent className="p-6">

          <h2 className="text-2xl font-bold mb-6">
            Contract Events
          </h2>

          <div className="space-y-4">

            {contractEvents.map(
              (event, index) => (

                <div
                  key={index}
                  className="border rounded-lg p-4"
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="font-bold">
                        {event.type}
                      </p>

                      <p className="text-muted-foreground">
                        {event.message}
                      </p>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {event.timestamp}
                    </p>

                  </div>

                </div>
              )
            )}

          </div>

        </CardContent>

      </Card>

    </div>
  );
}