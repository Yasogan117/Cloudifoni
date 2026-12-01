import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const events = await db.orm.public.RecoveryEvent.select(
      "id",
      "scenario",
      "severity",
      "rtoMinutes",
      "rpoMinutes",
      "createdAt"
    )
      .orderBy((e) => e.createdAt.desc())
      .limit(8)
      .all();
    return NextResponse.json({ ok: true, events });
  } catch (error) {
    console.error("[recovery/events] failed:", error);
    return NextResponse.json({ ok: false, events: [] }, { status: 500 });
  }
}
