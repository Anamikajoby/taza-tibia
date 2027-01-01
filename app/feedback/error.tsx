"use client";

import ErrorFallback from "@/components/ErrorFallback";

export default function FeedbackError({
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
      title="Couldn't load feedback"
      message="We ran into a hiccup loading the feedback page. Please try again."
    />
  );
}
