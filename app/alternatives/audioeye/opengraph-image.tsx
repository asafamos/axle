import { renderGuideOg } from "@/lib/og";

export const runtime = "edge";
export const alt = "axle vs AudioEye — source-first accessibility CI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return renderGuideOg({
    badge: "Compare · vs AudioEye",
    title: "axle vs AudioEye — source-first, not hybrid overlay.",
    subtitle:
      "Fix suggestions at the source in CI, with no runtime script on your page.",
    footer: "axlescan.com · CI-time scan · No overlay widget",
  });
}
