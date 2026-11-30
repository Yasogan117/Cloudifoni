import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid access key" }, { status: 401 });
  }
  try {
    const [enquiries, subscribers, events, enquiryCount, subscriberCount, eventCount] =
      await Promise.all([
        db.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
        db.subscriber.findMany({ orderBy: { createdAt: "desc" }, take: 100 }),
        db.recoveryEvent.findMany({ orderBy: { createdAt: "desc" }, take: 30 }),
        db.enquiry.count(),
        db.subscriber.count(),
        db.recoveryEvent.count(),
      ]);
    return NextResponse.json({
      ok: true,
      enquiries,
      subscribers,
      events,
      counts: { enquiries: enquiryCount, subscribers: subscriberCount, events: eventCount },
    });
  } catch (error) {
    console.error("[admin/data] failed:", error);
    return NextResponse.json({ ok: false, error: "Failed to load admin data" }, { status: 500 });
  }
}
