import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import ZAI from "z-ai-web-dev-sdk";
import { getDb } from "@/lib/db";
import { buildFallbackPlan, parsePlan, PLAN_SYSTEM_PROMPT, type RecoveryPlan } from "@/lib/recovery";

export const dynamic = "force-dynamic";

const schema = z.object({
  scenario: z.string().trim().min(4, "Describe the failure in a few words").max(400),
});

export async function POST(req: NextRequest) {
  try {
    const db = getDb();
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid scenario" },
        { status: 400 }
      );
    }
    const scenario = parsed.data.scenario;

    let plan: RecoveryPlan | null = null;
    try {
      const zai = await ZAI.create();
      const completion = await zai.chat.completions.create({
        messages: [
          { role: "assistant", content: PLAN_SYSTEM_PROMPT },
          { role: "user", content: `Failure scenario: ${scenario}` },
        ],
        thinking: { type: "disabled" },
      });
      const raw = completion.choices[0]?.message?.content ?? "";
      plan = parsePlan(raw, scenario);
    } catch (aiError) {
      console.error("[recovery/plan] AI generation failed, using fallback:", aiError);
    }

    if (!plan) {
      plan = buildFallbackPlan(scenario);
    }

    const event = await db.orm.public.RecoveryEvent.create({
      scenario,
      severity: plan.severity,
      summary: plan.summary,
      plan: JSON.stringify(plan.steps),
      rtoMinutes: plan.rtoMinutes,
      rpoMinutes: plan.rpoMinutes,
      source: "console",
    });

    return NextResponse.json({ ok: true, plan, eventId: event.id });
  } catch (error) {
    console.error("[recovery/plan] failed:", error);
    return NextResponse.json(
      { ok: false, error: "Sentinel could not compose a plan right now. Please retry." },
      { status: 500 }
    );
  }
}
