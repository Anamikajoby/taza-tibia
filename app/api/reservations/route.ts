import { NextRequest, NextResponse } from "next/server";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { SLOT_CAPACITY } from "@/lib/data";
import { db } from "@/src/db";
import { reservations } from "@/src/db/schema";

const reservationSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120),
  phone: z.string().trim().min(1, "Please enter a phone number.").max(40),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date."),
  timeSlot: z.string().trim().min(1, "Please choose a preferred time."),
  guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(SLOT_CAPACITY, `Maximum ${SLOT_CAPACITY} guests per time slot.`),
  occasion: z.string().trim().max(80).optional().default("Just a visit"),
  specialRequests: z.string().trim().max(500).optional().default(""),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid reservation details.",
        },
        { status: 400 }
      );
    }

    const { name, phone, date, timeSlot, guests, occasion, specialRequests } =
      parsed.data;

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

    if (bookedGuests + guests > SLOT_CAPACITY) {
      return NextResponse.json(
        {
          error:
            "Sorry, this time slot no longer has enough seats. Please choose another time.",
          remainingSeats,
        },
        { status: 409 }
      );
    }

    const [created] = await db
      .insert(reservations)
      .values({
        name,
        phone,
        date,
        timeSlot,
        guests,
        occasion: occasion || "Just a visit",
        specialRequests: specialRequests || "",
      })
      .returning();

    return NextResponse.json(
      {
        reservation: {
          id: `RES${String(created.id).padStart(6, "0")}`,
          name: created.name,
          phone: created.phone,
          date: created.date,
          timeSlot: created.timeSlot,
          guests: created.guests,
          occasion: created.occasion,
          specialRequests: created.specialRequests,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/reservations error:", error);
    return NextResponse.json(
      { error: "Failed to save reservation. Please try again." },
      { status: 500 }
    );
  }
}
