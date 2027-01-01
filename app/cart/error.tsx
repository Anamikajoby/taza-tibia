"use client";

import ErrorFallback from "@/components/ErrorFallback";

export default function CartError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorFallback
      error={error}
      reset={reset}
      title="Couldn't load your basket"
      message="We ran into a problem reading your basket. Please try again."
    />
  );
}
