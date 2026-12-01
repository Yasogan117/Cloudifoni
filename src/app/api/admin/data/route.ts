import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { isAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdmin(req)) {
    return NextResponse.json({ ok: false, error: "Invalid access key" }, { status: 401 });
  }
  try {
    const db = getDb();
    const [enquiries, subscribers, events, enquiryCount, subscriberCount, eventCount] =
      await Promise.all([
        db.orm.public.Enquiry.orderBy((e) => e.createdAt.desc()).limit(50).all(),
        db.orm.public.Subscriber.orderBy((s) => s.createdAt.desc()).limit(100).all(),
        db.orm.public.RecoveryEvent.orderBy((e) => e.createdAt.desc()).limit(30).all(),
        db.orm.public.Enquiry.aggregate((a) => ({ total: a.count() })).then((r) => r.total),
        db.orm.public.Subscriber.aggregate((a) => ({ total: a.count() })).then((r) => r.total),
        db.orm.public.RecoveryEvent.aggregate((a) => ({ total: a.count() })).then((r) => r.total),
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
