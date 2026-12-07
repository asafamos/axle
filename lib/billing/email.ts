import { Resend } from "resend";

let client: Resend | null = null;

function resend(): Resend | null {
  if (client) return client;
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  client = new Resend(key);
  return client;
}

/**
 * The customer-facing canonical URL. Reads from NEXT_PUBLIC_SITE_URL — same
 * value used for canonical / sitemap / OG metadata. Hardcoding a dead domain
 * (axle.dev didn't resolve as of 2026-04-27) cost us at least one
 * subscription refund: the customer paid, opened the welcome email, every
 * link 404'd, and they refunded.
 */
function siteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://axlescan.com").replace(/\/$/, "");
}

const SANDBOX_FROM = "axle <onboarding@resend.dev>";

/**
 * Is e-mail delivery configured well enough to reach a real customer?
 *
 * Returns a human-readable reason when it is not. Callers use this to tell a
 * permanent misconfiguration (never worth retrying) apart from a transient send
 * failure (worth retrying).
 */
export function emailConfigProblem(): string | null {
  if (!process.env.RESEND_API_KEY) return "RESEND_API_KEY is not set";
  const configured = process.env.RESEND_FROM?.trim();
  if (!configured || configured === SANDBOX_FROM) {
    return (
      "RESEND_FROM is not set to a verified domain — Resend's sandbox sender only " +
      "delivers to addresses verified in the dashboard, so customers get nothing"
    );
  }
  return null;
}

/**
 * Sender for internal alerts to ourselves. Unlike {@link fromAddress} this must
 * never throw and never give up: the alert it carries is often *about*
 * RESEND_FROM being unset, so refusing to send without RESEND_FROM would
 * suppress exactly the message a human needs. The sandbox sender is legitimate
 * here because the recipient is our own dashboard-verified address.
 */
function internalAlertFrom(): string {
  return process.env.RESEND_FROM?.trim() || SANDBOX_FROM;
}

/**
 * A Resend rejection, tagged with whether retrying could ever help.
 *
 * `permanent` means the request will be rejected identically forever — an
 * unverified sending domain, a malformed address, a restricted API key. Retrying
 * those just spins the provider's webhook queue for three days while the
 * customer sits there having paid, so callers should escalate to a human
 * instead. Everything else (rate limits, 5xx, network) is transient.
 */
export class EmailSendError extends Error {
  readonly permanent: boolean;
  constructor(message: string, permanent: boolean) {
    super(message);
    this.name = "EmailSendError";
    this.permanent = permanent;
  }
}

/** Resend error names/status codes that no amount of retrying will fix. */
function isPermanentSendError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const { name, statusCode } = error as { name?: string; statusCode?: number };
  const permanentNames = new Set([
    "validation_error", // malformed from/to
    "invalid_from_address", // domain not verified for sending
    "restricted_api_key", // key lacks send permission
    "missing_api_key",
    "invalid_api_key",
    "not_found",
  ]);
  if (name && permanentNames.has(name)) return true;
  // 4xx other than 429 is a client-side problem we cannot retry our way out of.
  return typeof statusCode === "number" && statusCode >= 400 && statusCode < 500 && statusCode !== 429;
}

/**
 * Resend's `onboarding@resend.dev` is a SANDBOX domain that only delivers to
 * email addresses verified in the Resend dashboard. If we silently use it
 * for live customers, their welcome emails get rejected by Resend with no
 * surface-level error and the customer never receives their API key — direct
 * cause of refunds. RESEND_FROM must be explicitly set in production to a
 * verified domain (e.g. "axle <hello@axlescan.com>" or a custom
 * verified domain).
 */
function fromAddress(): string {
  const configured = process.env.RESEND_FROM?.trim();
  if (configured && configured !== SANDBOX_FROM) return configured;
  // In dev / preview we're OK falling through to the sandbox; in production
  // we make the failure loud so it's caught at deploy time, not at the
  // moment a customer pays.
  if (process.env.NODE_ENV === "production" && !process.env.ALLOW_SANDBOX_EMAIL) {
    throw new Error(
      "RESEND_FROM is not configured (or still set to the Resend sandbox address). " +
        "Customers will not receive their API keys. Set RESEND_FROM in Vercel " +
        "env to a verified domain. Set ALLOW_SANDBOX_EMAIL=1 to bypass for testing.",
    );
  }
  return SANDBOX_FROM;
}

/**
 * Notify the founder when a *genuinely external* lead is captured (a stranger
 * leaves their email under a scan result — not a self-test or health probe).
 * Best-effort: this must NEVER throw or block a lead capture. Without it, the
 * first real lead sat undiscovered for 3 days (found only on a manual /admin
 * refresh). Recipient defaults to the human reply-to; override with
 * LEAD_NOTIFY_TO. Requires RESEND_API_KEY + RESEND_FROM (already set in prod
 * for welcome emails); silently no-ops if email isn't configured.
 */
export async function sendLeadNotificationEmail(lead: {
  email: string;
  url?: string;
  critical?: number;
  serious?: number;
  violations?: number;
  source?: string;
  contact_ok?: boolean;
}): Promise<void> {
  try {
    const r = resend();
    if (!r) return; // no RESEND_API_KEY — nothing to do
    const to = process.env.LEAD_NOTIFY_TO?.trim() || "info@axlescan.com";
    const site = siteUrl();
    const host = (() => {
      try {
        return lead.url ? new URL(lead.url).hostname : "";
      } catch {
        return "";
      }
    })();
    const sev =
      lead.critical != null || lead.serious != null
        ? `${lead.critical ?? 0} critical · ${lead.serious ?? 0} serious`
        : lead.violations != null
          ? `${lead.violations} violations`
          : "";
    const subject = `🎯 New external lead: ${lead.email}${host ? ` (${host})` : ""}`;
    const lines = [
      "A non-internal email just landed under a scan result.",
      "",
      `Email:  ${lead.email}`,
      lead.url ? `Site:   ${lead.url}` : "",
      sev ? `Found:  ${sev}` : "",
      lead.source ? `Source: ${lead.source}` : "",
      lead.contact_ok
        ? "May contact: YES (ticked the box, offers included)"
        : "May contact: no (gave the address for the report only)",
      "",
      `Full dashboard: ${site}/admin`,
    ].filter(Boolean);
    const { error } = await r.emails.send({
      from: fromAddress(),
      to,
      subject,
      text: lines.join("\n"),
    });
    if (error) {
      console.warn(
        `[email] lead notification failed for ${lead.email}: ${
          typeof error === "object" ? JSON.stringify(error) : String(error)
        }`,
      );
    }
  } catch (err) {
    // Swallow everything — a lead capture must never fail because the
    // founder-notification email errored (e.g. RESEND_FROM unset in prod).
    console.warn(
      `[email] lead notification threw for ${lead.email}: ${
        err instanceof Error ? err.message : String(err)
      }`,
    );
  }
}

export async function sendApiKeyEmail(opts: {
  to: string;
  apiKey: string;
  plan: "site" | "team" | "business";
}): Promise<void> {
  const r = resend();
  if (!r) {
    console.warn("[email] RESEND_API_KEY missing — skipping email send");
    return;
  }
  const planName =
    opts.plan === "business" ? "Business" : opts.plan === "site" ? "Site" : "Team";
  const site = siteUrl();
  const accountUrl = `${site}/account`;
  const from = fromAddress();
  // Onboarding differs by buyer: a Site customer is a WordPress site owner who
  // pastes the key into the plugin — GitHub Action / CLI instructions would
  // only confuse them. Team / Business are developer plans, so keep those.
  const isSite = opts.plan === "site";
  const howToText = isSite
    ? [
        "How to use it:",
        `• Open ${accountUrl} and paste this key once. It is stored in your browser.`,
        `• On ${site}, scan your site's URL. Every issue gets a Fix button that writes an AI-generated code change.`,
        "• On WordPress? In the free AsafAmos WCAG Accessibility Checker plugin (version 1.3 or newer), open Tools → Accessibility Checker → Settings, paste this key, then click \"Generate AI fix\" on any violation.",
        "• The fixes are code changes for your theme or content, so someone needs to apply them. Reply to this email if you want a hand.",
      ]
    : [
        "How to use it:",
        `• Web: visit ${accountUrl} and paste the key once to unlock unlimited fixes in the browser.`,
        "• VS Code: set it as the axle.apiKey setting of the axle extension.",
        "• WordPress: open Tools → Accessibility Checker → Settings and paste it.",
        "• The GitHub Action and CLI don't use this key; for AI fixes there, set your own ANTHROPIC_API_KEY.",
      ];
  const howToHtml = isSite
    ? [
        `<h3>How to use it</h3>`,
        `<ol>`,
        `<li>Open <a href="${accountUrl}">${accountUrl}</a> and paste this key once. It is stored in your browser.</li>`,
        `<li>On <a href="${site}">${site}</a>, scan your site's URL. Every issue gets a <strong>Fix</strong> button that writes an AI-generated code change.</li>`,
        `<li>On WordPress? In the free <strong>AsafAmos WCAG Accessibility Checker</strong> plugin (version 1.3 or newer), open Tools → Accessibility Checker → Settings, paste this key, then click <strong>Generate AI fix</strong> on any violation.</li>`,
        `<li>The fixes are code changes for your theme or content, so someone needs to apply them. Reply to this email if you want a hand.</li>`,
        `</ol>`,
      ].join("")
    : [
        `<h3>How to use it</h3>`,
        `<ul>`,
        `<li><strong>Web:</strong> paste at <a href="${accountUrl}">${accountUrl}</a> once to unlock unlimited fixes in the browser.</li>`,
        `<li><strong>VS Code:</strong> set it as the <code>axle.apiKey</code> setting of the axle extension.</li>`,
        `<li><strong>WordPress:</strong> open Tools → Accessibility Checker → Settings and paste it.</li>`,
        `<li>The GitHub Action and CLI don't use this key; for AI fixes there, set your own <code>ANTHROPIC_API_KEY</code>.</li>`,
        `</ul>`,
      ].join("");
  const { error } = await r.emails.send({
    from,
    // The sending domain (e.g. a send-only subdomain like axle.amoss.co.il) has
    // no inbox, so a bare "reply to this email" would bounce. Route replies to a
    // real mailbox that Asaf reads — this must match the address named in the body.
    replyTo: "info@axlescan.com",
    to: opts.to,
    subject: `Your axle API key — welcome to ${planName}`,
    text: [
      `Welcome to axle ${planName}.`,
      "",
      "Your API key (copy now — we won't show it again):",
      "",
      opts.apiKey,
      "",
      ...howToText,
      "",
      "To cancel or manage billing, use your Polar receipt or reply to this email.",
      "",
      "If anything's broken, just reply to this email — it goes to a real human. info@axlescan.com",
      "",
      "axle provides remediation assistance, not a compliance certificate.",
    ].join("\n"),
    html: [
      `<p>Welcome to <strong>axle ${planName}</strong>.</p>`,
      `<p>Your API key (copy now — we won't show it again):</p>`,
      `<pre style="background:#f5f5f5;padding:12px;border-radius:6px;font-family:monospace;user-select:all;word-break:break-all;">${opts.apiKey}</pre>`,
      howToHtml,
      `<p>To cancel or manage billing, use your Polar receipt or reply to this email.</p>`,
      `<p>If anything's broken, just reply to this email — it goes to a real human at <a href="mailto:info@axlescan.com">info@axlescan.com</a>.</p>`,
      `<p style="color:#888;font-size:12px;">axle provides remediation assistance, not a compliance certificate.</p>`,
    ].join(""),
  });
  if (error) {
    // Loud-fail so the webhook handler can decide what to do. Tagged with
    // whether a retry could ever succeed: transient failures are worth
    // redelivering, permanent ones need a human, not another attempt.
    throw new EmailSendError(
      `[email] Resend send failed for ${opts.to}: ${typeof error === "object" ? JSON.stringify(error) : String(error)}`,
      isPermanentSendError(error),
    );
  }
}

/**
 * Tell a human that someone paid and did not get their key.
 *
 * Best-effort by construction: it never throws, and it falls back to both a
 * default recipient and the sandbox sender, because the situations it reports
 * are precisely the ones where LEAD_NOTIFY_TO or RESEND_FROM may be missing.
 * An alert that silently no-ops in the one case it was written for is worse
 * than no alert at all — it looks like coverage that isn't there.
 */
export async function sendKeyDeliveryFailureAlert(alert: {
  email: string;
  plan: string;
  customerId: string;
  apiKey: string;
  reason: string;
}): Promise<void> {
  try {
    const r = resend();
    if (!r) {
      // No API key at all: the console is genuinely the only channel left.
      console.error(
        `[email] CANNOT ALERT (no RESEND_API_KEY) — ${alert.email} paid and did not receive key ${alert.apiKey}: ${alert.reason}`,
      );
      return;
    }
    const to = process.env.LEAD_NOTIFY_TO?.trim() || "info@axlescan.com";
    const payload = {
      to,
      subject: `⚠️ axle: ${alert.email} paid but did NOT receive their key`,
      text: [
        `Customer:    ${alert.email}`,
        `Plan:        ${alert.plan}`,
        `Customer ID: ${alert.customerId}`,
        `API key:     ${alert.apiKey}`,
        "",
        `Reason:      ${alert.reason}`,
        "",
        "Send this key to them manually, then fix the cause above.",
      ].join("\n"),
    };

    const primaryFrom = internalAlertFrom();
    const { error } = await r.emails.send({ from: primaryFrom, ...payload });
    if (!error) return;

    // The most likely reason this alert failed is the same reason the customer's
    // e-mail failed: RESEND_FROM names a domain that was never verified. Fall
    // back to the sandbox sender, which does reach a dashboard-verified address.
    if (primaryFrom !== SANDBOX_FROM) {
      const retry = await r.emails.send({ from: SANDBOX_FROM, ...payload });
      if (!retry.error) return;
    }
    console.error(
      `[email] delivery-failure alert itself failed for ${alert.email}: ${
        typeof error === "object" ? JSON.stringify(error) : String(error)
      } — key was ${alert.apiKey}`,
    );
  } catch (err) {
    // Alerting must never be the thing that fails the webhook.
    console.error(
      `[email] delivery-failure alert threw for ${alert.email}: ${
        err instanceof Error ? err.message : String(err)
      } — key was ${alert.apiKey}`,
    );
  }
}

/**
 * Send the free-scan report to the person who requested it. Best-effort: the
 * results are ALSO returned to the page and shown inline, so a delivery
 * failure never blocks the user — we only log it. This replaces the old
 * "queue it and a human operator emails it manually" design, under which the
 * report was, in practice, never sent at all.
 */
export type ScanReportOpts = {
  to: string;
  url: string;
  violations: Array<{
    id: string;
    impact: "minor" | "moderate" | "serious" | "critical" | null;
    help: string;
    helpUrl: string;
    nodeCount: number;
  }>;
  summary: { critical: number; serious: number; moderate: number; minor: number };
  permalink?: string | null;
  /** "he" sends the report in Hebrew (RTL); anything else is English. */
  locale?: "en" | "he";
  /**
   * Mention the paid plan only to someone who ticked the box allowing offers
   * (see the privacy page). Leave unset otherwise.
   */
  offers?: boolean;
};

export async function sendScanReportEmail(opts: ScanReportOpts): Promise<boolean> {
  const r = resend();
  if (!r) return false;
  if (opts.locale === "he") return sendScanReportEmailHe(r, opts);

  const esc = (str: string) =>
    str.replace(
      /[&<>"']/g,
      (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ||
        c,
    );

  let host = opts.url;
  try {
    host = new URL(opts.url).hostname;
  } catch {
    /* keep raw url as the label */
  }

  const total = opts.violations.length;
  const s = opts.summary;
  const site = siteUrl();
  const pluginUrl =
    "https://wordpress.org/plugins/asafamos-accessibility-scanner/";
  const top = opts.violations.slice(0, 12);
  const nodeWord = (n: number) => `${n} element${n === 1 ? "" : "s"}`;

  const headline =
    total === 0
      ? "No WCAG 2.1 / 2.2 AA violations were detected by automated testing."
      : `Found ${total} issue type${total === 1 ? "" : "s"}: ${s.critical} critical · ${s.serious} serious · ${s.moderate} moderate · ${s.minor} minor.`;

  const text = [
    `Your accessibility scan for ${host}`,
    "",
    headline,
    total === 0
      ? "Automated tools catch roughly 57% of WCAG issues — a human review is still recommended."
      : "",
    "",
    ...(top.length
      ? [
          "Top issues:",
          ...top.map(
            (v) =>
              `- [${(v.impact || "issue").toUpperCase()}] ${v.id} — ${v.help} (${nodeWord(v.nodeCount)})`,
          ),
          "",
        ]
      : []),
    opts.permalink ? `Full shareable report: ${opts.permalink}` : "",
    "",
    "On WordPress?",
    `- Free plugin (re-scan anytime): ${pluginUrl}`,
    opts.offers
      ? `- Site plan ($19/mo) suggests a code fix for each issue: ${site}/pricing`
      : "",
    opts.offers
      ? "We mention the paid plan because you allowed offers. Reply \"stop\" to opt out."
      : "",
    "",
    "Reply to this email if you'd like help — it reaches a real person.",
    "",
    "axle provides remediation assistance, not a compliance certificate.",
  ]
    .filter((l) => l !== "")
    .join("\n");

  const rows = top
    .map(
      (v) =>
        `<tr><td style="padding:4px 10px 4px 0;border-bottom:1px solid #eee;white-space:nowrap;"><strong>${(v.impact || "issue").toUpperCase()}</strong></td><td style="padding:4px 0;border-bottom:1px solid #eee;"><a href="${esc(v.helpUrl)}">${esc(v.id)}</a> — ${esc(v.help)} <span style="color:#888;">(${nodeWord(v.nodeCount)})</span></td></tr>`,
    )
    .join("");

  const html = [
    `<p>Your accessibility scan for <strong>${esc(host)}</strong>:</p>`,
    `<p>${esc(headline)}</p>`,
    total === 0
      ? `<p style="color:#555;">Automated tools catch ~57% of WCAG issues — a human review is still recommended.</p>`
      : `<table style="border-collapse:collapse;font-size:14px;">${rows}</table>`,
    opts.permalink
      ? `<p><a href="${esc(opts.permalink)}">View the full shareable report →</a></p>`
      : "",
    `<p><strong>On WordPress?</strong></p>`,
    `<ul><li><a href="${pluginUrl}">Free plugin</a> — re-scan anytime.</li>${
      opts.offers
        ? `<li><a href="${site}/pricing">Site plan ($19/mo)</a> — suggests a code fix for each issue.</li>`
        : ""
    }</ul>`,
    opts.offers
      ? `<p style="color:#888;font-size:12px;">We mention the paid plan because you allowed offers. Reply &quot;stop&quot; to opt out.</p>`
      : "",
    `<p>Reply to this email if you'd like help — it reaches a real person.</p>`,
    `<p style="color:#888;font-size:12px;">axle provides remediation assistance, not a compliance certificate.</p>`,
  ].join("");

  try {
    const from = fromAddress();
    const { error } = await r.emails.send({
      from,
      replyTo: "info@axlescan.com",
      to: opts.to,
      subject:
        total === 0
          ? `Accessibility scan for ${host} — no automated issues found`
          : `Accessibility scan for ${host} — ${total} issue${total === 1 ? "" : "s"} found`,
      text,
      html,
    });
    if (error) {
      console.warn(
        `[email] scan report to ${opts.to} rejected: ${typeof error === "object" ? JSON.stringify(error) : String(error)}`,
      );
      return false;
    }
    return true;
  } catch (err) {
    console.warn(
      `[email] scan report to ${opts.to} threw: ${err instanceof Error ? err.message : String(err)}`,
    );
    return false;
  }
}

const IMPACT_HE: Record<string, string> = {
  critical: "קריטי",
  serious: "חמור",
  moderate: "בינוני",
  minor: "קל",
};

/**
 * Hebrew (RTL) variant of the free-scan report. Same data and best-effort
 * contract as {@link sendScanReportEmail}: never throws, the results are also
 * shown on the page. Rule ids and their one-line descriptions come from axe-core
 * and stay in English (the email says so) — they link to the full rule docs.
 */
async function sendScanReportEmailHe(r: Resend, opts: ScanReportOpts): Promise<boolean> {
  const esc = (str: string) =>
    str.replace(
      /[&<>"']/g,
      (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ||
        c,
    );

  let host = opts.url;
  try {
    host = new URL(opts.url).hostname;
  } catch {
    /* keep the raw url as the label */
  }

  const total = opts.violations.length;
  const s = opts.summary;
  const site = siteUrl();
  const pluginUrl =
    "https://wordpress.org/plugins/asafamos-accessibility-scanner/";
  const statementUrl = `${site}/statement?utm_source=scan-email-he`;
  const pricingUrl = `${site}/pricing?utm_source=scan-email-he`;
  const top = opts.violations.slice(0, 12);
  const elements = (n: number) => (n === 1 ? "אלמנט אחד" : `${n} אלמנטים`);
  const level = (v: { impact: string | null }) =>
    IMPACT_HE[v.impact || ""] || "בעיה";

  const headline =
    total === 0
      ? "בדף שנבדק לא זוהו הפרות WCAG 2.1 / 2.2 AA שניתן לזהות אוטומטית."
      : `בדף שנבדק נמצאו ${total} סוגי בעיות: ${s.critical} קריטיות · ${s.serious} חמורות · ${s.moderate} בינוניות · ${s.minor} קלות.`;

  const text = [
    `בדיקת הנגישות עבור ${host}`,
    "",
    headline,
    total === 0
      ? "בדיקה אוטומטית תופסת כ-57% מבעיות WCAG, ולכן מומלצת גם בדיקה אנושית."
      : "",
    "",
    ...(top.length
      ? [
          "הבעיות המרכזיות (שם הכלל והתיאור באנגלית, כפי שמופיעים ב-axe-core):",
          ...top.map(
            (v) => `- [${level(v)}] ${v.id} — ${v.help} (${elements(v.nodeCount)})`,
          ),
          "",
        ]
      : []),
    opts.permalink ? `דוח מלא לשיתוף: ${opts.permalink}` : "",
    "",
    "מה הלאה:",
    `- הצהרת נגישות בעברית (טיוטה לבדיקת יועץ משפטי), חינם: ${statementUrl}`,
    `- התוסף החינמי לוורדפרס: ${pluginUrl}`,
    opts.offers
      ? `- הצעות תיקון בקוד (לבדיקה לפני יישום), מסלול Site ($19 לחודש): ${pricingUrl}`
      : "",
    opts.offers
      ? "המסלול בתשלום מוזכר כי אישרתם לקבל הצעות. להסרה השיבו \"הסר\"."
      : "",
    "",
    "אפשר להשיב למייל הזה, והוא מגיע לאדם אמיתי.",
    "",
    "זו בדיקה אוטומטית ואינה ייעוץ משפטי או אישור תאימות.",
  ]
    .filter((l) => l !== "")
    .join("\n");

  const rows = top
    .map(
      (v) =>
        `<tr><td style="padding:4px 0 4px 10px;border-bottom:1px solid #eee;white-space:nowrap;"><strong>${esc(level(v))}</strong></td><td style="padding:4px 0;border-bottom:1px solid #eee;"><a href="${esc(v.helpUrl)}" dir="ltr">${esc(v.id)}</a> — <span dir="ltr">${esc(v.help)}</span> <span style="color:#888;">(${elements(v.nodeCount)})</span></td></tr>`,
    )
    .join("");

  const html = [
    `<div dir="rtl" lang="he" style="text-align:right;">`,
    `<p>בדיקת הנגישות עבור <strong dir="ltr">${esc(host)}</strong>:</p>`,
    `<p>${esc(headline)}</p>`,
    total === 0
      ? `<p style="color:#555;">בדיקה אוטומטית תופסת כ-57% מבעיות WCAG, ולכן מומלצת גם בדיקה אנושית.</p>`
      : `<p style="color:#555;font-size:13px;">שם הכלל והתיאור מופיעים באנגלית, כפי שהם ב-axe-core, ומקושרים להסבר המלא.</p><table style="border-collapse:collapse;font-size:14px;">${rows}</table>`,
    opts.permalink
      ? `<p><a href="${esc(opts.permalink)}">לדוח המלא לשיתוף ←</a></p>`
      : "",
    `<p><strong>מה הלאה:</strong></p>`,
    `<ul><li><a href="${statementUrl}">הצהרת נגישות בעברית</a> (טיוטה לבדיקת יועץ משפטי), חינם.</li><li><a href="${pluginUrl}">התוסף החינמי לוורדפרס</a>.</li>${
      opts.offers
        ? `<li><a href="${pricingUrl}">מסלול Site ($19 לחודש)</a>: הצעות תיקון בקוד, לבדיקה לפני יישום.</li>`
        : ""
    }</ul>`,
    opts.offers
      ? `<p style="color:#888;font-size:12px;">המסלול בתשלום מוזכר כי אישרתם לקבל הצעות. להסרה השיבו &quot;הסר&quot;.</p>`
      : "",
    `<p>אפשר להשיב למייל הזה, והוא מגיע לאדם אמיתי.</p>`,
    `<p style="color:#888;font-size:12px;">זו בדיקה אוטומטית ואינה ייעוץ משפטי או אישור תאימות.</p>`,
    `</div>`,
  ].join("");

  try {
    const { error } = await r.emails.send({
      from: fromAddress(),
      replyTo: "info@axlescan.com",
      to: opts.to,
      subject:
        total === 0
          ? `בדיקת נגישות ל-${host}: לא נמצאו בעיות אוטומטיות`
          : `בדיקת נגישות ל-${host}: נמצאו ${total} סוגי בעיות`,
      text,
      html,
    });
    if (error) {
      console.warn(
        `[email] he scan report to ${opts.to} rejected: ${typeof error === "object" ? JSON.stringify(error) : String(error)}`,
      );
      return false;
    }
    return true;
  } catch (err) {
    console.warn(
      `[email] he scan report to ${opts.to} threw: ${err instanceof Error ? err.message : String(err)}`,
    );
    return false;
  }
}
