"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

interface TrackedOrder {
  orderCode: string;
  items: { id: number; name: string; quantity: number; unitPrice: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: string;
  statusLabel: string;
  createdAt: string;
}

export default function TrackOrderPage() {
  const [orderIdInput, setOrderIdInput] = useState("");
  const [searched, setSearched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [foundOrder, setFoundOrder] = useState<TrackedOrder | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const error = !orderIdInput.trim() ? "Please enter your order ID." : "";
  const showError = Boolean((touched || submitted) && error);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (error) return;

    setIsSearching(true);
    setApiError(null);
    setFoundOrder(null);

    try {
      const normalized = orderIdInput.trim().toUpperCase();
      const res = await fetch(`/api/orders/${encodeURIComponent(normalized)}`);
      if (res.status === 404) {
        setFoundOrder(null);
        setSearched(true);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error ?? "Unable to look up this order right now.");
        setSearched(true);
        return;
      }
      setFoundOrder(data.order);
      setSearched(true);
    } catch {
      setApiError("Unable to reach the server. Please try again.");
      setSearched(true);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <main>
      <Link href="/" className="back-link">
        ← Back to Welcome
      </Link>
      <div className="eyebrow animate-enter animate-delay-1">A little update</div>
      <h1 className="animate-enter animate-delay-2" style={{ fontSize: "clamp(32px, 4vw, 46px)", margin: "8px 0 15px" }}>Where&apos;s your order?</h1>
      <p className="menu-intro">
        Enter your order ID to see its demo tracking information.
      </p>

      <div className="panel track-box reveal">
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="orderIdInput">Order ID</label>
            <input
              id="orderIdInput"
              required
              placeholder="Example: TAZ123456"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              onBlur={() => setTouched(true)}
              aria-invalid={showError}
            />
            {showError && <span className="field-error">{error}</span>}
          </div>

          <button
            className="btn form-actions"
            type="submit"
            disabled={isSearching}
          >
            {isSearching ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Searching...
              </>
            ) : (
              "Track order"
            )}
          </button>
        </form>

        <div className="track-result">
          {searched && apiError && (
            <div className="notice show">{apiError}</div>
          )}

          {searched && !apiError && !foundOrder && (
            <div className="notice show">
              We couldn&apos;t find this order ID. Please check the ID and try
              again.
            </div>
          )}

          {foundOrder && (
            <div className="track-status">
              <h3>{foundOrder.statusLabel}</h3>
              <p>
                <strong>Order ID:</strong> {foundOrder.orderCode}
              </p>
              <p>
                <strong>Items:</strong>
                <br />
                {foundOrder.items.map((item, idx) => (
                  <span key={item.id}>
                    {item.name} × {item.quantity}
                    {idx < foundOrder.items.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p>
                <strong>Total:</strong> ₹{foundOrder.total}
              </p>
              <p>
                <strong>Status:</strong> {foundOrder.statusLabel}
              </p>
              <p>
                <strong>Placed:</strong>{" "}
                {new Date(foundOrder.createdAt).toLocaleString()}
              </p>
              <p className="capacity-note">
                Order status is loaded directly from our database.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
