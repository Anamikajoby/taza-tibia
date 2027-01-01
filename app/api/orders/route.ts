import { NextRequest, NextResponse } from "next/server";
import { eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { DELIVERY_FEE } from "@/lib/data";
import { db } from "@/src/db";
import { menuItems, orderItems, orders } from "@/src/db/schema";

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        menuItemId: z.number().int().positive(),
        quantity: z.number().int().min(1).max(50),
      })
    )
    .min(1, "Your basket is empty."),
});

function generateOrderCode(): string {
  return `TAZ${Math.floor(100000 + Math.random() * 900000)}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid order request payload.",
        },
        { status: 400 }
      );
    }

    const quantityMap = new Map<number, number>();
    for (const item of parsed.data.items) {
      quantityMap.set(
        item.menuItemId,
        (quantityMap.get(item.menuItemId) ?? 0) + item.quantity
      );
    }

    const ids = Array.from(quantityMap.keys());
    const dbItems = await db
      .select()
      .from(menuItems)
      .where(inArray(menuItems.id, ids));

    if (dbItems.length !== ids.length) {
      return NextResponse.json(
        { error: "One or more menu items could not be found." },
        { status: 400 }
      );
    }

    const lineItems = dbItems.map((dbItem) => {
      const quantity = quantityMap.get(dbItem.id)!;
      return {
        menuItemId: dbItem.id,
        name: dbItem.name,
        quantity,
        unitPrice: dbItem.price,
      };
    });

    const subtotal = lineItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const deliveryFee = DELIVERY_FEE;
    const total = subtotal + deliveryFee;

    let orderCode = generateOrderCode();
    for (let attempt = 0; attempt < 5; attempt++) {
      const existing = await db
        .select({ id: orders.id })
        .from(orders)
        .where(eq(orders.orderCode, orderCode))
        .limit(1);
      if (existing.length === 0) break;
      orderCode = generateOrderCode();
    }

    const [createdOrder] = await db
      .insert(orders)
      .values({
        orderCode,
        subtotal,
        deliveryFee,
        total,
        status: "received",
      })
      .returning();

    await db.insert(orderItems).values(
      lineItems.map((item) => ({
        orderId: createdOrder.id,
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
      }))
    );

    return NextResponse.json(
      {
        order: {
          orderCode: createdOrder.orderCode,
          subtotal: createdOrder.subtotal,
          deliveryFee: createdOrder.deliveryFee,
          total: createdOrder.total,
          status: createdOrder.status,
          createdAt: createdOrder.createdAt,
          items: lineItems,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to place order. Please try again." },
      { status: 500 }
    );
  }
}
