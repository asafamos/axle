import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { scanUrl } from "@/lib/scanner";
import { kv } from "@/lib/billing/kv";
import { lookupKey } from "@/lib/billing/keys";
import { INTERNAL_HEADER, internalToken } from "@/lib/internal-token";

export const runtime = "nodejs";
export const maxDuration = 60;

// Public-result URL: every scan is persisted under axle:result:<id> with a
// 30-day TTL and the response includes a permalink the user can share. The
// ID is 12 random bytes (96 bits) base64url-encoded — unguessable, no PII.
// Sharing is opt-in: we just include the permalink in the response, the UI
// only shows it after the user clicks "share". Internal-hostname scans
// (localhost, private ranges) are not persisted to avoid accidentally
// exposing staging URLs through link-sharing.
const RESULT_TTL_SECONDS = 60 * 60 * 24 * 30;

function newResultId(): string {
  return randomBytes(12).toString("base64url");
}

function isInternalHostname(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".test") ||
    hostname.endsWith(".invalid") ||
    hostname.endsWith(".internal") ||
    /^127\./.test(hostname) ||
    /^10\./.test(hostname) ||
    /^192\.168\./.test(hostname) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)
  );
}

const SOURCE_ALLOWLIST = new Set([
  "web",
  "axle-cli",
  "axle-action",
  "axle-netlify",
  "axle-cloudflare",
  "axle-vercel",
  "axle-raycast",
  "axle-chrome",
  "axle-wordpress",
  "axle-shopify",
  "axle-mcp",
  "axle-vscode",
  "axle-storybook",
  "axle-slack",
  "openai-gpt",
  "claude-tool",
]);

function normalizeSource(raw: unknown): string {
  const s = typeof raw === "string" ? raw.trim().toLowerCase() : "";
  return SOURCE_ALLOWLIST.has(s) ? s : "unknown";
}

const FREE_WEB_SCAN_LIMIT_PER_DAY = 3;
// Editor, MCP, plugin and direct API calls without a key. Generous for a
// person, low enough that nobody can run their scanning on our bill.
const FREE_API_SCAN_LIMIT_PER_DAY = 50;

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  const realIp = req.headers.get("x-real-ip");
  return realIp?.trim() || "unknown";
}

/** True for the scan forms on our own pages, whatever `source` they claim. */
function fromOurPages(req: Request, source: string): boolean {
  if (source === "web") return true;
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

/**
 * Daily per-IP limit for scans without a paid key. `source` is whatever the
 * caller says it is, so it never lifts the limit. A key counts when it is a
 * real, active one (Bearer header, or the cookie saved on /account).
 */
async function checkRateLimit(
  req: Request,
  source: string
): Promise<{ allowed: true } | { allowed: false; used: number; limit: number }> {
  const token = internalToken();
  if (token && req.headers.get(INTERNAL_HEADER) === token) {
    return { allowed: true };
  }
  const auth = req.headers.get("authorization") ?? "";
  const key = auth.startsWith("Bearer ")
    ? auth.slice(7).trim()
    : /(?:^|;\s*)axle_key=([^;]+)/.exec(req.headers.get("cookie") ?? "")?.[1];
  if (key) {
    const record = await lookupKey(key).catch(() => null);
    if (record && (record.status === "active" || record.status === "trialing")) {
      return { allowed: true };
    }
  }
  const redis = kv();
  if (!redis) return { allowed: true };
  const web = fromOurPages(req, source);
  const limit = web ? FREE_WEB_SCAN_LIMIT_PER_DAY : FREE_API_SCAN_LIMIT_PER_DAY;
  const day = new Date().toISOString().slice(0, 10);
  const counter = `axle:rl:${web ? "scan" : "scan-api"}:${clientIp(req)}:${day}`;
  const used = await redis.incr(counter).catch(() => 0);
  await redis.expire(counter, 60 * 60 * 36).catch(() => {});
  if (used > limit) return { allowed: false, used, limit };
  return { allowed: true };
}

/**
 * Turn Playwright's raw navigation errors (which include a multi-line call
 * log) into a message a person can act on. Returns null for anything that is
 * not a "could not load that page" problem, so real bugs still surface as 500s.
 */
function explainScanFailure(err: unknown, url: string): string | null {
  const raw = err instanceof Error ? err.message : String(err);
  let host = url;
  try {
    host = new URL(url).host;
  } catch {
    /* keep the raw url */
  }
  if (/ERR_NAME_NOT_RESOLVED/.test(raw)) {
    return `Could not find "${host}" — check the hostname for typos.`;
  }
  if (
    /ERR_TUNNEL_CONNECTION_FAILED|ERR_EMPTY_RESPONSE|ERR_CONNECTION_REFUSED|ERR_ADDRESS_UNREACHABLE|ERR_CONNECTION_TIMED_OUT|ERR_CONNECTION_RESET|ERR_CONNECTION_CLOSED/.test(
      raw
    )
  ) {
    return `The scanner could not connect to ${host}. Hosted scans can only reach public websites — a localhost or private-network address is not reachable from our servers. Scan a deployed/preview URL instead, or run the free CLI on your machine: npx axle-cli scan ${url}`;
  }
  if (/ERR_CERT|ERR_SSL/.test(raw)) {
    return `${host} presented an invalid or untrusted HTTPS certificate, so the page could not be loaded.`;
  }
  if (/Timeout \d+ms exceeded|ERR_TIMED_OUT/.test(raw)) {
    return `${host} did not finish loading in time. Try again, or scan a lighter page.`;
  }
  return null;
}

async function bumpScanStats(source: string): Promise<void> {
  const redis = kv();
  if (!redis) return;
  const day = new Date().toISOString().slice(0, 10);
  // Fire-and-forget — never let stats errors block a scan.
  try {
    await Promise.all([
      redis.incr(`axle:stats:scans:${day}`),
      redis.incr("axle:stats:scans:all"),
      redis.incr(`axle:stats:scans:src:${source}`),
      redis.incr(`axle:stats:scans:src:${source}:${day}`),
    ]);
    // Expire the per-day keys in ~2 days so we don't accumulate forever.
    await redis.expire(`axle:stats:scans:${day}`, 60 * 60 * 48);
    await redis.expire(`axle:stats:scans:src:${source}:${day}`, 60 * 60 * 48);
  } catch {
    /* no-op */
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const url = String(body?.url || "").trim();
    const source = normalizeSource(body?.source);

    if (!url) {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 }
      );
    }

    const normalized = /^https?:\/\//i.test(url) ? url : `https://${url}`;

    try {
      new URL(normalized);
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 400 }
      );
    }

    const limit = await checkRateLimit(req, source);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Free tier: ${limit.limit} scans per day. Upgrade for unlimited scans and hosted AI fixes.`,
          code: "rate_limited",
          used: limit.used,
          limit: limit.limit,
          upgrade_url: "/#pricing",
        },
        { status: 402 }
      );
    }

    let result: Awaited<ReturnType<typeof scanUrl>>;
    try {
      result = await scanUrl(normalized, { publicOnly: true });
    } catch (err) {
      const friendly = explainScanFailure(err, normalized);
      if (friendly) {
        return NextResponse.json(
          { error: friendly, code: "unreachable" },
          { status: 422 }
        );
      }
      throw err;
    }
    await bumpScanStats(source);

    // Persist the scan for 30 days under an unguessable ID so the user can
    // share the result via /r/<id>. Skip for internal hostnames so we don't
    // create shareable URLs of someone's localhost / staging by accident.
    let resultId: string | null = null;
    let permalink: string | null = null;
    try {
      const hostname = new URL(normalized).hostname.toLowerCase();
      if (!isInternalHostname(hostname)) {
        const redis = kv();
        if (redis) {
          const id = newResultId();
          // Persisted record uses snake_case keys for the public /r/<id>
          // page schema; the in-flight ScanResult uses camelCase. We
          // explicitly map between them here so the two schemas can evolve
          // independently.
          const totalViolations = (result.violations || []).length;
          const record = {
            id,
            url: result.url || normalized,
            scanned_at: result.scannedAt || new Date().toISOString(),
            engine: "axe-core 4.11",
            summary: {
              violations: totalViolations,
              critical: result.summary?.critical ?? 0,
              serious: result.summary?.serious ?? 0,
              moderate: result.summary?.moderate ?? 0,
              minor: result.summary?.minor ?? 0,
              passes: result.passes ?? 0,
            },
            violations: result.violations || [],
            source,
          };
          await redis.set(`axle:result:${id}`, JSON.stringify(record), {
            ex: RESULT_TTL_SECONDS,
          });
          resultId = id;
          permalink = `/r/${id}`;
        }
      }
    } catch {
      // Persisting is best-effort. A failure here must not break the scan
      // response — the user still gets their results, just without a
      // shareable URL.
    }

    return NextResponse.json({ ...result, result_id: resultId, permalink });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown error during scan";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
