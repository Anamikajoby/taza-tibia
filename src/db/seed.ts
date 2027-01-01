import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq } from "drizzle-orm";
import { db } from "./index";
import { feedback, menuItems } from "./schema";

const seedMenuItems = [
  {
    name: "Cappuccino",
    category: "Coffee" as const,
    price: 140,
    description: "Fresh espresso with steamed milk and a soft layer of foam.",
    imageUrl:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Vanilla Latte",
    category: "Coffee" as const,
    price: 160,
    description: "Smooth espresso blended with milk and vanilla.",
    imageUrl:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Hot Chocolate",
    category: "Coffee" as const,
    price: 150,
    description: "Rich and comforting chocolate drink served warm.",
    imageUrl:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Butter Croissant",
    category: "Desserts" as const,
    price: 110,
    description: "Flaky, golden pastry with a buttery centre.",
    imageUrl:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Chocolate Brownie",
    category: "Desserts" as const,
    price: 130,
    description: "A soft, rich chocolate brownie.",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Strawberry Tart",
    category: "Desserts" as const,
    price: 170,
    description: "A delicate tart topped with fresh strawberries.",
    imageUrl:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Grilled Sandwich",
    category: "Food" as const,
    price: 180,
    description: "Toasted sandwich filled with fresh vegetables and cheese.",
    imageUrl:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Alfredo Pasta",
    category: "Food" as const,
    price: 240,
    description: "Creamy pasta prepared with a smooth Alfredo sauce.",
    imageUrl:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
  {
    name: "Garden Salad",
    category: "Food" as const,
    price: 160,
    description: "A fresh mix of seasonal vegetables and greens.",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop",
    isAvailable: true,
  },
];

const seedReviews = [
  {
    name: "Ananya",
    rating: 5,
    message:
      "A lovely place to spend a slow afternoon. The coffee was wonderful and the atmosphere felt like home.",
  },
  {
    name: "Rahul",
    rating: 5,
    message:
      "The food was fresh, the staff were welcoming and the whole experience was lovely.",
  },
  {
    name: "Meera",
    rating: 5,
    message: "A cosy little café with great desserts. Definitely coming back!",
  },
];

async function seed() {
  console.log("Seeding menu_items...");
  await db.insert(menuItems).values(seedMenuItems).onConflictDoNothing({
    target: menuItems.name,
  });

  console.log("Seeding feedback...");
  for (const review of seedReviews) {
    const existing = await db
      .select({ id: feedback.id })
      .from(feedback)
      .where(
        and(eq(feedback.name, review.name), eq(feedback.message, review.message))
      )
      .limit(1);

    if (existing.length === 0) {
      await db.insert(feedback).values(review);
    }
  }

  console.log("Seed complete.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
