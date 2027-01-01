import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/src/db";
import { menuItems, orderItems, orders } from "@/src/db/schema";

const statusLabels: Record<string, string> = {
  received: "Order received",
  preparing: "Preparing",
  out_for_delivery: "Out for delivery",
  delivered: "Delivered",
};

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ orderCode: string }> }
) {
  try {
    const { orderCode } = await context.params;
    const normalized = orderCode.trim().toUpperCase();

    if (!normalized) {
      return NextResponse.json(
        { error: "Order code is required." },
        { status: 400 }
      );
    }

    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderCode, normalized))
      .limit(1);

    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    const items = await db
      .select({
        id: orderItems.menuItemId,
        name: menuItems.name,
        quantity: orderItems.quantity,
        unitPrice: orderItems.unitPrice,
      })
      .from(orderItems)
      .innerJoin(menuItems, eq(orderItems.menuItemId, menuItems.id))
      .where(eq(orderItems.orderId, order.id));

    return NextResponse.json({
      order: {
        orderCode: order.orderCode,
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        total: order.total,
        status: order.status,
        statusLabel: statusLabels[order.status] ?? order.status,
        createdAt: order.createdAt,
        items,
      },
    });
  } catch (error) {
    console.error("GET /api/orders/[orderCode] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch order details." },
      { status: 500 }
    );
  }
}
