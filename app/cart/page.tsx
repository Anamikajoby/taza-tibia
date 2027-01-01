"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { DELIVERY_FEE } from "@/lib/data";
import { useApp } from "@/components/AppProvider";
import EmptyState from "@/components/EmptyState";

export default function CartPage() {
  const { cart, changeQuantity, removeFromCart, clearCart, showToast } =
    useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutInfo, setCheckoutInfo] = useState<{
    empty?: boolean;
    orderId?: string;
    error?: string;
  } | null>(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  const handleCheckout = async () => {
    if (cart.length === 0) {
      setCheckoutInfo({ empty: true });
      return;
    }

    setIsSubmitting(true);
    setCheckoutInfo(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({
            menuItemId: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setCheckoutInfo({
          error: data.error ?? "Failed to place order. Please try again.",
        });
        return;
      }

      const orderCode: string = data.order.orderCode;
      clearCart();
      setCheckoutInfo({ orderId: orderCode });
      showToast(`Order ${orderCode} placed successfully.`);
    } catch {
      setCheckoutInfo({
        error: "Unable to reach the server. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <Link href="/menu" className="back-link">
        ← Back to Menu
      </Link>
      <div className="eyebrow animate-enter animate-delay-1">Your little collection</div>
      <h1 className="animate-enter animate-delay-2" style={{ fontSize: "clamp(32px, 4vw, 46px)", margin: "8px 0 15px" }}>Your basket.</h1>
      <p className="menu-intro">
        Everything you&apos;ve picked, all in one place.
      </p>

      <div className="cart-layout reveal">
        <div className="cart-list">
          {cart.length === 0 ? (
            <EmptyState
              icon="☕"
              title="Your basket is empty."
              message="There's something delicious waiting for you on our menu."
              actionLabel="Explore the menu"
              actionHref="/menu"
            />
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={95}
                  height={95}
                  sizes="95px"
                  loading="lazy"
                  style={{ objectFit: "cover", borderRadius: 6 }}
                />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price} each</p>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, -1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <strong>{item.quantity}</strong>
                    <button
                      type="button"
                      onClick={() => changeQuantity(item.id, 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Remove "${item.name}" from your basket?`
                        )
                      ) {
                        removeFromCart(item.id);
                        showToast(`Removed "${item.name}" from your basket.`);
                      }
                    }}
                  >
                    Remove item
                  </button>
                </div>

                <strong>₹{item.price * item.quantity}</strong>
              </div>
            ))
          )}
        </div>

        <div className="panel cart-summary">
          <h3>Order summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <strong>₹{subtotal}</strong>
          </div>
          <div className="summary-line">
            <span>Delivery</span>
            <strong>₹{delivery}</strong>
          </div>
          <div className="summary-line total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>

          <button
            type="button"
            className="btn checkout-btn"
            onClick={handleCheckout}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Placing order...
              </>
            ) : (
              "Place order"
            )}
          </button>

          <p className="delivery-note">
            Delivery fee of ₹{DELIVERY_FEE} applies to orders with items in the
            basket.
          </p>

          {checkoutInfo && (
            <div className="notice show">
              {checkoutInfo.empty ? (
                "Your basket is empty. Add something from our menu first."
              ) : checkoutInfo.error ? (
                checkoutInfo.error
              ) : (
                <>
                  Your order has been placed successfully.
                  <br />
                  Your order ID is <strong>{checkoutInfo.orderId}</strong>.
                  <br />
                  <Link href="/track-order">Track your order</Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
