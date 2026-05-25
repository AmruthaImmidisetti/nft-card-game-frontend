import { useState } from "react";

export function useTransactionStatus() {

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const executeTransaction =
    async (
      callback: () => Promise<void>
    ) => {

      try {

        setLoading(true);

        setError(null);

        setSuccess(false);

        await callback();

        setSuccess(true);

      } catch {

        setError(
          "Transaction failed"
        );

      } finally {

        setLoading(false);

      }
    };

  return {
    loading,
    success,
    error,
    executeTransaction,
  };
}