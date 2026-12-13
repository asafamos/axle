import { NextResponse } from "next/server";
import { kv } from "@/lib/billing/kv";
import { isInternalEmail } from "@/lib/internal";
import { emailDomainAcceptsMail } from "@/lib/email-domain";
import { consentFor, storedConsent } from "@/lib/leads";
import {
  sendLeadNotificationEmail,
  sendScanReportEmail,
} from "@/lib/billing/email";
import { scanUrl } from "@/lib/scanner";

export const runtime = "nodejs";
export const maxDuration = 60;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_MAX = 500;
const SUSPICIOUS_TLD = /\.(local|test|invalid|example)$/i;

/**
 * /api/free-scan — accepts a URL + email, RUNS the scan now, emails the report,
 * and returns the results so the page can show them inline immediately.
 *
 * This replaces the previous design, which only queued the request for a human
 * operator to pick up from /admin and email manually — in practice that step
 * never happened, so every "check your inbox" promise went unfulfilled. Now the
 * scan runs synchronously (maxDuration 60s), results come straight back to the
 * caller, and the email is a best-effort copy (never blocks the response).
 *
 * Anti-abuse: URL must parse as http/https and not be an internal hostname;
 * 5 reports a day per email address and 10 per IP address.
 */
export async function POST(req: Request) {
  let body: {
    email?: string;
    url?: string;
    source?: string;
    locale?: string;
    contactOk?: boolean;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Hebrew landing page sends locale:"he" — it localises the API's own error
  // messages and the emailed report. Anything else is English.
  const locale: "en" | "he" = body.locale === "he" ? "he" : "en";
  const t = (en: string, he: string) => (locale === "he" ? he : en);

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: t("Invalid email", "כתובת האימייל אינה תקינה") }, { status: 400 });
  }

  const rawUrl = String(body.url || "").trim();
  if (!rawUrl || rawUrl.length > URL_MAX) {
    return NextResponse.json({ error: t("Invalid URL", "כתובת האתר אינה תקינה") }, { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: t("Could not parse URL", "לא הצלחנו לקרוא את כתובת האתר. כדאי להתחיל ב-https://") }, { status: 400 });
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return NextResponse.json(
      { error: t("Only http/https URLs are accepted", "מתקבלות רק כתובות שמתחילות ב-http או https") },
      { status: 400 },
    );
  }
  if (
    parsed.hostname === "localhost" ||
    parsed.hostname.startsWith("127.") ||
    parsed.hostname.startsWith("192.168.") ||
    parsed.hostname.startsWith("10.") ||
    SUSPICIOUS_TLD.test(parsed.hostname)
  ) {
    return NextResponse.json(
      {
        error: t(
          "Internal/test hostnames are not accepted on the public scan endpoint",
          "כתובות פנימיות או כתובות בדיקה אינן נתמכות בבדיקה הציבורית",
        ),
      },
      { status: 400 },
    );
  }

  // A report sent to a domain that cannot receive mail only bounces, which costs
  // sender reputation — and the "lead" is not one.
  if (!(await emailDomainAcceptsMail(email))) {
    return NextResponse.json(
      {
        error: t(
          "That email domain can't receive mail. Check the address.",
          "הדומיין של האימייל לא יכול לקבל דואר. כדאי לבדוק את הכתובת.",
        ),
      },
      { status: 400 },
    );
  }

  const redis = kv();

  // Daily limits per address and per IP (best-effort; never blocks on infra
  // failure). Without the IP one, a new address per request scans without end.
  if (redis) {
    try {
      const day = new Date().toISOString().slice(0, 10);
      const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
      const limits: Array<[string, number]> = [
        [`axle:free-scan:rate:${email}:${day}`, 5],
        [`axle:free-scan:rate-ip:${ip}:${day}`, 10],
      ];
      for (const [key, limit] of limits) {
        const used = await redis.incr(key);
        await redis.expire(key, 60 * 60 * 26);
        if (used > limit) {
          return NextResponse.json(
            {
              error: t(
                "Daily free-scan limit reached. Try again tomorrow.",
                "הגעתם למגבלת הבדיקות היומית. נסו שוב מחר.",
              ),
            },
            { status: 429 },
          );
        }
      }
    } catch {
      /* rate-limit infra down — do not block the user */
    }
  }

  const source =
    typeof body.source === "string" ? body.source.slice(0, 40) : "free-scan-page";

  // Capture the lead + counters (best-effort). Done before the scan so a lead is
  // never lost even if the scan then fails.
  const previous = redis
    ? await redis.get(`axle:lead:${email}`).catch(() => "x")
    : null;
  const isNew = !previous;
  const ticked = body.contactOk === true;
  const newlyConsented = ticked && !storedConsent(previous).contact_ok;
  const consent = consentFor(previous, ticked, new Date());
  if (redis) {
    try {
      const now = Date.now();
      const day = new Date().toISOString().slice(0, 10);
      await redis.set(
        `axle:lead:${email}`,
        JSON.stringify({
          email,
          url: parsed.toString().slice(0, URL_MAX),
          source: `free-scan:${source}`,
          created_at: now,
          created_at_iso: new Date(now).toISOString(),
          ...consent,
        }),
      );
      await redis.incr("axle:stats:free-scan:all");
      await redis.incr(`axle:stats:free-scan:${day}`);
      await redis.expire(`axle:stats:free-scan:${day}`, 60 * 60 * 48);
      // A lead is counted (and listed) once, however many scans or submissions
      // the same address makes afterwards.
      if (isNew) {
        await redis.lpush("axle:leads:list", email);
        await redis.incr("axle:stats:leads:all");
        await redis.incr(`axle:stats:leads:${day}`);
        await redis.expire(`axle:stats:leads:${day}`, 60 * 60 * 48);
      }
    } catch {
      /* lead capture failed — continue; the scan is the priority */
    }
  }

  // Notify the founder of a genuinely new external lead, or of an existing one
  // who has just allowed us to write to them (best-effort).
  if ((isNew || newlyConsented) && !isInternalEmail(email)) {
    await sendLeadNotificationEmail({
      email,
      url: parsed.toString(),
      source: `free-scan:${source}`,
      contact_ok: consent.contact_ok,
    });
  }

  // Run the scan now.
  let result;
  try {
    result = await scanUrl(parsed.toString(), { publicOnly: true });
  } catch (err) {
    console.warn(
      `[free-scan] scan failed for ${parsed.hostname}: ${err instanceof Error ? err.message : String(err)}`,
    );
    return NextResponse.json({
      ok: true,
      scanned: false,
      host: parsed.hostname,
      message: t(
        "We couldn't load that URL to scan it. Make sure it's a public page (not behind a login) and try again.",
        "לא הצלחנו לטעון את הכתובת כדי לבדוק אותה. ודאו שזה דף ציבורי (ללא התחברות) ונסו שוב.",
      ),
    });
  }

  const violations = result.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    helpUrl: v.helpUrl,
    nodeCount: Array.isArray(v.nodes) ? v.nodes.length : 0,
  }));

  // Best-effort emailed copy (never blocks / throws).
  await sendScanReportEmail({
    to: email,
    url: result.url,
    violations,
    summary: result.summary,
    permalink: result.permalink ?? null,
    locale,
    offers: consent.contact_ok,
  });

  return NextResponse.json({
    ok: true,
    scanned: true,
    host: parsed.hostname,
    title: result.title,
    total: violations.length,
    summary: result.summary,
    // Cap the inline list; the email carries the same top slice.
    violations: violations.slice(0, 20),
    emailed: email,
  });
}
