"use client";

import ErrorFallback from "@/components/ErrorFallback";

export default function MenuError({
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
      title="Couldn't load the menu"
      message="Something interrupted our kitchen feed. Please try again."
    />
  );
}
