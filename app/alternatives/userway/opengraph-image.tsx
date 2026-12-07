import { renderGuideOg } from "@/lib/og";

export const runtime = "edge";
export const alt = "axle vs UserWay — source-code accessibility fixes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderGuideOg({
    badge: "Compare · vs UserWay",
    title: "axle vs UserWay — real fixes, not a widget.",
    subtitle:
      "CI scanning and code-fix suggestions at the source. Free tier available.",
    footer: "axlescan.com · CI-time scan · No overlay widget",
  });
}
