"use client";

import { useState } from "react";
import { Category, Product, products } from "@/lib/data";
import { useApp } from "@/components/AppProvider";
import EmptyState from "@/components/EmptyState";

const categories: Category[] = ["All", "Coffee", "Desserts", "Food"];

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [addedId, setAddedId] = useState<number | null>(null);
  const { addToCart, showToast } = useApp();

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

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
      <h2 className="animate-enter animate-delay-2">Something good is brewing.</h2>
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
        {filteredProducts.length === 0 ? (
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
            <div className="food-art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src = `https://placehold.co/600x400/f0e2d2/704b35?text=${encodeURIComponent(
                    product.name
                  )}`;
                }}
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
