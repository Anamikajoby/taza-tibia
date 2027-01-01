"use client";

import Link from "next/link";
import { useState } from "react";
import { DELIVERY_FEE, Order, readStorage, saveStorage } from "@/lib/data";
import { useApp } from "@/components/AppProvider";
import EmptyState from "@/components/EmptyState";

export default function CartPage() {
  const { cart, changeQuantity, removeFromCart, clearCart, showToast } =
    useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutInfo, setCheckoutInfo] = useState<{
    empty?: boolean;
    orderId?: string;
  } | null>(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    if (cart.length === 0) {
      setCheckoutInfo({ empty: true });
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const orderId = "TAZ" + Math.floor(100000 + Math.random() * 900000);
      const order: Order = {
        id: orderId,
        items: cart,
        total: subtotal + DELIVERY_FEE,
        status: "Order received",
        date: new Date().toISOString(),
      };

      const orders = readStorage<Order[]>("tazaOrders", []);
      orders.push(order);
      saveStorage("tazaOrders", orders);

      clearCart();
      setCheckoutInfo({ orderId });
      setIsSubmitting(false);
      showToast(`Order ${orderId} placed successfully.`);
    }, 350);
  };

  return (
    <main>
      <Link href="/menu" className="back-link">
        ← Back to Menu
      </Link>
      <div className="eyebrow animate-enter animate-delay-1">Your little collection</div>
      <h2 className="animate-enter animate-delay-2">Your basket.</h2>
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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.onerror = null;
                    target.src =
                      "https://placehold.co/200x200/f0e2d2/704b35?text=Food";
                  }}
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
