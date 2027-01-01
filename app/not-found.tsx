import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <div className="error-state">
        <div className="error-state-icon" aria-hidden="true">
          404
        </div>
        <h2>Page not found</h2>
        <p>
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
          have been moved or doesn&apos;t exist.
        </p>
        <Link href="/" className="btn">
          Back to welcome
        </Link>
      </div>
    </main>
  );
}
