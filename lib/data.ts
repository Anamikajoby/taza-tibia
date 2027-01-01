export type Category = "All" | "Coffee" | "Desserts" | "Food";

export interface Product {
  id: number;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  description: string;
  image: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: string;
  date: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
}

export const DELIVERY_FEE = 40;
export const SLOT_CAPACITY = 30;

export const products: Product[] = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    price: 140,
    description: "Fresh espresso with steamed milk and a soft layer of foam.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Vanilla Latte",
    category: "Coffee",
    price: 160,
    description: "Smooth espresso blended with milk and vanilla.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Hot Chocolate",
    category: "Coffee",
    price: 150,
    description: "Rich and comforting chocolate drink served warm.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Butter Croissant",
    category: "Desserts",
    price: 110,
    description: "Flaky, golden pastry with a buttery centre.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 130,
    description: "A soft, rich chocolate brownie.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Strawberry Tart",
    category: "Desserts",
    price: 170,
    description: "A delicate tart topped with fresh strawberries.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Grilled Sandwich",
    category: "Food",
    price: 180,
    description: "Toasted sandwich filled with fresh vegetables and cheese.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Alfredo Pasta",
    category: "Food",
    price: 240,
    description: "Creamy pasta prepared with a smooth Alfredo sauce.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "Garden Salad",
    category: "Food",
    price: 160,
    description: "A fresh mix of seasonal vegetables and greens.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop",
  },
];

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export function getToday(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
