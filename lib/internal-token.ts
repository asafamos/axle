import { createHmac } from "node:crypto";

/**
 * Lets our own server-side callers (the Slack command, which has already
 * verified Slack's signature) use /api/scan without sharing one visitor's
 * daily limit across every workspace.
 */
export const INTERNAL_HEADER = "x-axle-internal";

export function internalToken(): string | null {
  const secret = process.env.SLACK_SIGNING_SECRET;
  if (!secret) return null;
  return createHmac("sha256", secret).update("internal-scan").digest("hex");
}
