"use client";

interface ErrorFallbackProps {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
  message?: string;
}

export default function ErrorFallback({
  reset,
  title = "Something went wrong",
  message = "We couldn't load this page right now. Please give it another try.",
}: ErrorFallbackProps) {
  return (
    <main>
      <div className="error-state" role="alert">
        <div className="error-state-icon" aria-hidden="true">
          !
        </div>
        <h2>{title}</h2>
        <p>{message}</p>
        <button type="button" className="btn" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
