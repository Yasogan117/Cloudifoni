import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const events = await db.recoveryEvent.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        scenario: true,
        severity: true,
        rtoMinutes: true,
        rpoMinutes: true,
        createdAt: true,
      },
    });
    return NextResponse.json({ ok: true, events });
  } catch (error) {
    console.error("[recovery/events] failed:", error);
    return NextResponse.json({ ok: false, events: [] }, { status: 500 });
  }
}
