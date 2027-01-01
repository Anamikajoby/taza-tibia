"use client";

import { FormEvent, useState } from "react";
import { Order, readStorage } from "@/lib/data";

export default function TrackOrderPage() {
  const [orderIdInput, setOrderIdInput] = useState("");
  const [searched, setSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setIsSearching(true);
    window.setTimeout(() => {
      const normalized = orderIdInput.trim().toUpperCase();
      const orders = readStorage<Order[]>("tazaOrders", []);
      const match = orders.find((item) => item.id === normalized) ?? null;
      setFoundOrder(match);
      setSearched(true);
      setIsSearching(false);
    }, 300);
  };

  return (
    <main>
      <div className="eyebrow animate-enter animate-delay-1">A little update</div>
      <h2 className="animate-enter animate-delay-2">Where&apos;s your order?</h2>
      <p className="menu-intro">
        Enter your order ID to see its demo tracking information.
      </p>

      <div className="panel track-box reveal">
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="orderIdInput">Order ID</label>
            <input
              id="orderIdInput"
              required
              placeholder="Example: TAZ123456"
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
            />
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
          {searched && !foundOrder && (
            <div className="notice show">
              We couldn&apos;t find this order ID in this browser. Please check
              the ID and try again.
            </div>
          )}

          {foundOrder && (
            <div className="track-status">
              <h3>Order received</h3>
              <p>
                <strong>Order ID:</strong> {foundOrder.id}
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
                <strong>Status:</strong> {foundOrder.status}
              </p>
              <p>
                <strong>Placed:</strong>{" "}
                {new Date(foundOrder.date).toLocaleString()}
              </p>
              <p className="capacity-note">
                This is a demonstration tracking system. It does not provide
                live delivery updates.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
