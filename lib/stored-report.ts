import type { ScanReportOpts } from "@/lib/billing/email";

/** Ids minted by /api/scan: 12 random bytes, base64url. */
export const RESULT_ID = /^[A-Za-z0-9_-]{16}$/;

type StoredViolation = {
  id: string;
  impact: ScanReportOpts["violations"][number]["impact"];
  help: string;
  helpUrl: string;
  nodes?: unknown[];
};

/**
 * Turn a stored `/r/<id>` record into the contents of a report email. The email
 * is built only from what we scanned and stored, never from text the caller
 * sends, so the endpoint cannot be used to mail arbitrary content to strangers.
 */
export function reportFromStored(
  record: unknown,
  id: string,
  siteUrl: string,
): Omit<ScanReportOpts, "to" | "locale"> | null {
  let value = record;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return null;
    }
  }
  const stored = value as {
    url?: unknown;
    violations?: unknown;
    summary?: Partial<ScanReportOpts["summary"]>;
  } | null;
  if (!stored || typeof stored.url !== "string" || !Array.isArray(stored.violations)) {
    return null;
  }

  return {
    url: stored.url,
    violations: (stored.violations as StoredViolation[]).map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      helpUrl: v.helpUrl,
      nodeCount: Array.isArray(v.nodes) ? v.nodes.length : 0,
    })),
    summary: {
      critical: stored.summary?.critical ?? 0,
      serious: stored.summary?.serious ?? 0,
      moderate: stored.summary?.moderate ?? 0,
      minor: stored.summary?.minor ?? 0,
    },
    permalink: `${siteUrl.replace(/\/$/, "")}/r/${id}`,
  };
}
