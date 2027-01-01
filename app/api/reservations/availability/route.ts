import { NextRequest, NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { SLOT_CAPACITY } from "@/lib/data";
import { db } from "@/src/db";
import { reservations } from "@/src/db/schema";

export async function GET(request: NextRequest) {
  try {
    const date = request.nextUrl.searchParams.get("date")?.trim();
    const timeSlot = request.nextUrl.searchParams.get("timeSlot")?.trim();

    if (!date || !timeSlot) {
      return NextResponse.json(
        { error: "Both date and timeSlot query parameters are required." },
        { status: 400 }
      );
    }

    const [row] = await db
      .select({
        bookedGuests: sql<number>`coalesce(sum(${reservations.guests}), 0)::int`,
      })
      .from(reservations)
      .where(
        and(eq(reservations.date, date), eq(reservations.timeSlot, timeSlot))
      );

    const bookedGuests = row?.bookedGuests ?? 0;
    const remainingSeats = Math.max(0, SLOT_CAPACITY - bookedGuests);

    return NextResponse.json({
      date,
      timeSlot,
      capacity: SLOT_CAPACITY,
      bookedGuests,
      remainingSeats,
    });
  } catch (error) {
    console.error("GET /api/reservations/availability error:", error);
    return NextResponse.json(
      { error: "Failed to check availability." },
      { status: 500 }
    );
  }
}
