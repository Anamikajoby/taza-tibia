import { NextRequest, NextResponse } from "next/server";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/src/db";
import { menuItems } from "@/src/db/schema";

const validCategories = new Set(["Coffee", "Desserts", "Food"]);

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get("category");

    const whereClause =
      category && category !== "All" && validCategories.has(category)
        ? and(
            eq(menuItems.isAvailable, true),
            eq(
              menuItems.category,
              category as "Coffee" | "Desserts" | "Food"
            )
          )
        : eq(menuItems.isAvailable, true);

    const items = await db
      .select({
        id: menuItems.id,
        name: menuItems.name,
        category: menuItems.category,
        price: menuItems.price,
        description: menuItems.description,
        image: menuItems.imageUrl,
        imageUrl: menuItems.imageUrl,
        isAvailable: menuItems.isAvailable,
      })
      .from(menuItems)
      .where(whereClause)
      .orderBy(asc(menuItems.id));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/menu error:", error);
    return NextResponse.json(
      { error: "Failed to load menu items." },
      { status: 500 }
    );
  }
}
