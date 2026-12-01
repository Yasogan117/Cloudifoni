import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please share your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(1500),
});

export async function POST(req: NextRequest) {
  try {
    const db = getDb();
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid form data" },
        { status: 400 }
      );
    }
    const d = parsed.data;
    const enquiry = await db.orm.public.Enquiry.create({
      name: d.name,
      email: d.email,
      phone: d.phone || null,
      company: d.company || null,
      service: d.service || null,
      message: d.message,
    });
    return NextResponse.json({ ok: true, id: enquiry.id });
  } catch (error) {
    console.error("[enquiry] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your enquiry. Please try again." },
      { status: 500 }
    );
  }
}
