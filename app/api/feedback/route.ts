import { NextRequest, NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/src/db";
import { feedback } from "@/src/db/schema";

const feedbackSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(120),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Please choose a rating.")
    .max(5, "Rating must be between 1 and 5."),
  message: z
    .string()
    .trim()
    .min(1, "Please share a few words about your visit.")
    .max(1000),
});

export async function GET() {
  try {
    const reviews = await db
      .select({
        id: feedback.id,
        name: feedback.name,
        rating: feedback.rating,
        message: feedback.message,
        createdAt: feedback.createdAt,
      })
      .from(feedback)
      .orderBy(desc(feedback.createdAt), desc(feedback.id));

    return NextResponse.json({ reviews });
  } catch (error) {
    console.error("GET /api/feedback error:", error);
    return NextResponse.json(
      { error: "Failed to load guest reviews." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Please check your feedback.",
        },
        { status: 400 }
      );
    }

    const { name, email, rating, message } = parsed.data;

    const [created] = await db
      .insert(feedback)
      .values({
        name,
        email: email || null,
        rating,
        message,
      })
      .returning({
        id: feedback.id,
        name: feedback.name,
        rating: feedback.rating,
        message: feedback.message,
        createdAt: feedback.createdAt,
      });

    return NextResponse.json({ review: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/feedback error:", error);
    return NextResponse.json(
      { error: "Failed to submit feedback. Please try again." },
      { status: 500 }
    );
  }
}
