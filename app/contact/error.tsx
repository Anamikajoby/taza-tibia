"use client";

import ErrorFallback from "@/components/ErrorFallback";

export default function ContactError({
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
      title="Couldn't load contact details"
      message="We couldn't display our location and details right now. Please try again."
    />
  );
}
