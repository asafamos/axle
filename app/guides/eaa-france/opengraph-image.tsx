import { renderGuideOg } from "@/lib/og";

export const runtime = "edge";
export const alt = "RGAA + EAA — guide pour développeurs en France";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderGuideOg({
    badge: "France · EAA",
    title: "L'EAA pour les développeurs.",
    subtitle:
      "Loi n° 2023-171 · amendes jusqu'à 7 500 € par contravention pour une entreprise",
    footer: "axlescan.com · WCAG 2.1 AA · EN 301 549",
  });
}
