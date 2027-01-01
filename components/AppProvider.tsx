"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItem, Product, readStorage, saveStorage } from "@/lib/data";

interface AppContextValue {
  cart: CartItem[];
  cartCount: number;
  isDark: boolean;
  toggleTheme: () => void;
  addToCart: (product: Product) => void;
  changeQuantity: (productId: number, change: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);

  const showToast = (message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  useEffect(() => {
    setCart(readStorage<CartItem[]>("tazaCart", []));
    const savedTheme = window.localStorage.getItem("tazaTheme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const shouldBeDark = savedTheme ? savedTheme === "dark" : prefersDark;
    document.body.classList.toggle("dark", shouldBeDark);
    setIsDark(shouldBeDark);
  }, []);

  const updateCart = (next: CartItem[]) => {
    setCart(next);
    saveStorage("tazaCart", next);
  };

  const toggleTheme = () => {
    const nextDark = !document.body.classList.contains("dark");
    document.body.classList.toggle("dark", nextDark);
    window.localStorage.setItem("tazaTheme", nextDark ? "dark" : "light");
    setIsDark(nextDark);
  };

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id);
    const next = existing
      ? cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [
          ...cart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
          },
        ];
    updateCart(next);
  };

  const changeQuantity = (productId: number, change: number) => {
    const next = cart
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(next);
  };

  const removeFromCart = (productId: number) => {
    updateCart(cart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    updateCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        cartCount,
        isDark,
        toggleTheme,
        addToCart,
        changeQuantity,
        removeFromCart,
        clearCart,
        showToast,
      }}
    >
      {children}
      {toasts.length > 0 && (
        <div className="toast-container" role="status" aria-live="polite">
          {toasts.map((toast) => (
            <div key={toast.id} className="toast">
              {toast.message}
            </div>
          ))}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
