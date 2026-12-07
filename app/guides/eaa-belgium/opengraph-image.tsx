import { renderGuideOg } from "@/lib/og";

export const runtime = "edge";
export const alt = "EAA in Belgium — Law of 5 November 2023";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderGuideOg({
    badge: "EAA · Belgique / België",
    title: "EAA in Belgium — the 5 November 2023 law.",
    subtitle:
      "SPF Économie / FOD Economie, fines up to €80k or 4% of turnover, CI pipeline.",
    footer: "axlescan.com  ·  EN 301 549 · WCAG 2.1 AA  ·  28 June 2025",
  });
}
