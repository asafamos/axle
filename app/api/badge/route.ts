import { NextResponse } from "next/server";
import { renderBadgeSvg, targetBadge, targetEndpoint } from "@/lib/badge";

export const runtime = "nodejs";

/**
 * GET /api/badge[?standard=WCAG+2.2+AA][&format=svg|json]
 *
 * Returns either:
 * - an SVG badge (default), to embed in a README or website
 * - shields.io endpoint-compatible JSON, for users who prefer shields.io
 *
 * It names a target standard and reads no scan data (see lib/badge). Older
 * embed codes also pass `url` and `status`; both are ignored.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const format = (url.searchParams.get("format") || "svg").toLowerCase();
  const standard = url.searchParams.get("standard");
  const headers = {
    "Cache-Control": "public, max-age=60",
    "Access-Control-Allow-Origin": "*",
  };

  if (format === "json") {
    return NextResponse.json(targetEndpoint(standard), { headers });
  }

  return new NextResponse(renderBadgeSvg(targetBadge(standard)), {
    headers: { ...headers, "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
