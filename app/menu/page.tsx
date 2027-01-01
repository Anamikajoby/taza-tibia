"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Category, Product } from "@/lib/data";
import { useApp } from "@/components/AppProvider";
import EmptyState from "@/components/EmptyState";

const categories: Category[] = ["All", "Coffee", "Desserts", "Food"];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [addedId, setAddedId] = useState<number | null>(null);
  const [items, setItems] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart, showToast } = useApp();

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError(null);

    const query =
      selectedCategory === "All"
        ? ""
        : `?category=${encodeURIComponent(selectedCategory)}`;

    fetch(`/api/menu${query}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error("Could not load the menu right now.");
        }
        return res.json();
      })
      .then((data: { items: Product[] }) => {
        if (active) {
          setItems(data.items ?? []);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load the menu right now."
          );
          setItems([]);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategory]);

  const filteredProducts = items;

  const handleAdd = (product: Product) => {
    addToCart(product);
    showToast(`Added "${product.name}" to your basket.`);
    setAddedId(product.id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 900);
  };

  return (
    <main>
      <div className="eyebrow animate-enter animate-delay-1">Fresh from our kitchen</div>
      <h1 className="animate-enter animate-delay-2" style={{ fontSize: "clamp(32px, 4vw, 46px)", margin: "8px 0 15px" }}>Something good is brewing.</h1>
      <p className="menu-intro">
        Take a look around our menu. Find your favourite, or discover something
        new to enjoy.
      </p>

      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter${selectedCategory === cat ? " active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid reveal">
        {isLoading ? (
          <div style={{ gridColumn: "1 / -1", padding: "32px 0", textAlign: "center" }}>
            <span className="spinner" aria-hidden="true" /> Loading menu...
          </div>
        ) : error ? (
          <div style={{ gridColumn: "1 / -1" }}>
            <div className="notice show">{error}</div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ gridColumn: "1 / -1" }}>
            <EmptyState
              icon="🍽️"
              title="No items in this category"
              message="Try viewing all menu items to see what's brewing today."
              actionLabel="Show all items"
              onAction={() => setSelectedCategory("All")}
            />
          </div>
        ) : (
          filteredProducts.map((product) => (
          <article key={product.id} className="menu-card">
            <div className="food-art" style={{ position: "relative" }}>
              <Image
                src={product.image}
                alt={`${product.name} — ${product.description}`}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1050px) 50vw, 33vw"
                style={{ objectFit: "cover" }}
                loading="lazy"
              />
            </div>

            <div className="menu-card-content">
              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <div className="menu-card-bottom">
                <span className="price">₹{product.price}</span>
                <button
                  type="button"
                  className="add-btn"
                  onClick={() => handleAdd(product)}
                >
                  {addedId === product.id ? "Added" : "Add to basket"}
                </button>
              </div>
            </div>
          </article>
          ))
        )}
      </div>
    </main>
  );
}
