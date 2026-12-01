import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

const schema = z.object({
  email: z.string().trim().email("Please enter a valid email").max(120),
});

export async function POST(req: NextRequest) {
  try {
    const db = getDb();
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid email" },
        { status: 400 }
      );
    }
    const email = parsed.data.email.toLowerCase();
    // The old upsert with an empty update branch: insert the email, and do
    // nothing when a subscriber with it already exists (atomic ON CONFLICT).
    await db.orm.public.Subscriber.createAndCount([{ email }], {
      onConflict: "skip",
      conflictOn: ["email"],
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[subscribe] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Could not subscribe right now. Please try again." },
      { status: 500 }
    );
  }
}
