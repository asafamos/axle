import { NextResponse } from "next/server";
import { PLAN_NOT_ON_SALE } from "@/lib/billing/polar";

export const runtime = "nodejs";

/**
 * The Stripe checkout only ever sold Team and Business, and neither is on sale.
 * The Stripe webhook stays, so that any key issued through it keeps working.
 */
export async function POST() {
  return NextResponse.json({ error: PLAN_NOT_ON_SALE }, { status: 410 });
}
