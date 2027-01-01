"use client";

import ErrorFallback from "@/components/ErrorFallback";

export default function TrackOrderError({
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
      title="Tracking unavailable"
      message="We couldn't load the order tracker right now. Please try again."
    />
  );
}
