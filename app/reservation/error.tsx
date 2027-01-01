"use client";

import ErrorFallback from "@/components/ErrorFallback";

export default function ReservationError({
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
      title="Reservations unavailable"
      message="We couldn't load the reservation form right now. Please try again."
    />
  );
}
