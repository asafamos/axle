import { renderGuideOg } from "@/lib/og";

export const runtime = "edge";
export const alt = "EAA in Denmark — Lov om tilgængelighed";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderGuideOg({
    badge: "EAA · Danmark",
    title: "Tilgængelighedsloven — til udviklere.",
    subtitle:
      "Erhvervsstyrelsen supervision, required service information, CI pipeline.",
    footer: "axlescan.com  ·  EN 301 549 · WCAG 2.1 AA  ·  28. juni 2025",
  });
}
