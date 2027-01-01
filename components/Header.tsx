"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/components/AppProvider";

const navItems = [
  { href: "/", label: "Welcome" },
  { href: "/menu", label: "Menu" },
  { href: "/reservation", label: "Reservations" },
  { href: "/cart", label: "Basket" },
  { href: "/track-order", label: "Track Order" },
  { href: "/feedback", label: "Feedback" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const { cartCount, toggleTheme } = useApp();

  return (
    <header>
      <div className="nav-wrap">
        <Link className="brand" href="/">
          <div className="brand-mark">T</div>
          <div>
            <div className="brand-name">Taza Tibia</div>
            <div className="brand-tag">A little cup of comfort</div>
          </div>
        </Link>

        <nav>
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={isActive ? "active" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            type="button"
          >
            ◐
          </button>
          <Link className="cart-nav" href="/cart">
            Basket (<span>{cartCount}</span>)
          </Link>
        </div>
      </div>
    </header>
  );
}
