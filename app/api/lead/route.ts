import { NextResponse } from "next/server";
import { kv } from "@/lib/billing/kv";
import { isInternalEmail } from "@/lib/internal";
import { emailDomainAcceptsMail } from "@/lib/email-domain";
import { storedConsent } from "@/lib/leads";
import {
  sendLeadNotificationEmail,
  sendScanReportEmail,
} from "@/lib/billing/email";
import { RESULT_ID, reportFromStored } from "@/lib/stored-report";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REPORTS_PER_EMAIL_PER_DAY = 3;
const REPORTS_PER_IP_PER_DAY = 10;

/**
 * /api/lead — the email box under a scan result. With a `resultId` it emails
 * that stored report to the address, which is what the box promises.
 */

export async function POST(req: Request) {
  let body: {
    email?: string;
    url?: string;
    violations?: number;
    critical?: number;
    serious?: number;
    source?: string;
    resultId?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (!(await emailDomainAcceptsMail(email))) {
    return NextResponse.json(
      { error: "That email domain can't receive mail. Check the address." },
      { status: 400 },
    );
  }

  const resultId = typeof body.resultId === "string" ? body.resultId : "";
  if (resultId && !RESULT_ID.test(resultId)) {
    return NextResponse.json({ error: "Unknown report" }, { status: 400 });
  }
  const sendFailed = "We couldn't send the email. Try again in a few minutes.";

  const redis = kv();
  if (!redis && resultId) {
    return NextResponse.json({ error: sendFailed }, { status: 503 });
  }
  if (!redis) {
    // If KV is down we still accept the submission so the user sees success;
    // we just lose the lead. Better than blocking a signup on infra issues.
    return NextResponse.json({ ok: true, stored: false });
  }

  let report: ReturnType<typeof reportFromStored> = null;
  if (resultId) {
    const stored = await redis.get(`axle:result:${resultId}`).catch(() => null);
    report = reportFromStored(
      stored,
      resultId,
      process.env.NEXT_PUBLIC_SITE_URL || "https://axlescan.com",
    );
    if (!report) {
      return NextResponse.json(
        { error: "That report is no longer available. Run the scan again." },
        { status: 404 },
      );
    }
    const day = new Date().toISOString().slice(0, 10);
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const limits: Array<[string, number]> = [
      [`axle:report:rate:${email}:${day}`, REPORTS_PER_EMAIL_PER_DAY],
      [`axle:report:rate-ip:${ip}:${day}`, REPORTS_PER_IP_PER_DAY],
    ];
    for (const [key, limit] of limits) {
      const used = await redis.incr(key).catch(() => 0);
      await redis.expire(key, 60 * 60 * 26).catch(() => {});
      if (used > limit) {
        return NextResponse.json(
          { error: "Daily report-email limit reached. Try again tomorrow." },
          { status: 429 },
        );
      }
    }
  }

  const record = {
    email,
    url: report?.url.slice(0, 500) ?? (typeof body.url === "string" ? body.url.slice(0, 500) : ""),
    violations: report?.violations.length ?? (Number.isFinite(body.violations) ? Number(body.violations) : 0),
    critical: report?.summary.critical ?? (Number.isFinite(body.critical) ? Number(body.critical) : 0),
    serious: report?.summary.serious ?? (Number.isFinite(body.serious) ? Number(body.serious) : 0),
    source: typeof body.source === "string" ? body.source.slice(0, 40) : "scan-result",
    created_at: Date.now(),
    created_at_iso: new Date().toISOString(),
    ua: req.headers.get("user-agent")?.slice(0, 200) || "",
  };

  // Is this a brand-new email (vs an idempotent re-subscribe)? Checked before
  // the set so we only ping the founder once per lead. Fail-closed: if the
  // lookup errors, treat as not-new and skip the notification.
  const previous = await redis.get(`axle:lead:${email}`).catch(() => "x");
  const isNew = !previous;
  // This form has no consent box, so keep whatever was granted elsewhere.
  const lead = { ...record, ...storedConsent(previous) };

  try {
    // Store as the latest record keyed by email (idempotent — re-subscribe updates).
    await redis.set(`axle:lead:${email}`, JSON.stringify(lead));
    // List and count a lead once, however many times the same address submits.
    if (isNew) {
      await redis.lpush("axle:leads:list", email);
      const day = new Date().toISOString().slice(0, 10);
      await redis.incr("axle:stats:leads:all");
      await redis.incr(`axle:stats:leads:${day}`);
      await redis.expire(`axle:stats:leads:${day}`, 60 * 60 * 48);
    }
  } catch {
    return NextResponse.json({ ok: true, stored: false });
  }

  // Brand-new *external* lead → notify the founder so it isn't discovered days
  // late on a manual /admin refresh. Internal self-tests are skipped.
  if (isNew && !isInternalEmail(email)) {
    await sendLeadNotificationEmail(lead);
  }

  if (!report) return NextResponse.json({ ok: true, stored: true });

  const emailed = await sendScanReportEmail({
    ...report,
    to: email,
    offers: lead.contact_ok === true,
  });
  if (!emailed) {
    return NextResponse.json({ error: sendFailed }, { status: 502 });
  }
  return NextResponse.json({ ok: true, stored: true, emailed: true });
}
