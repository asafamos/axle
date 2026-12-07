import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free accessibility badge for your site",
  description:
    "Embed a shield naming the accessibility standard you work to on your README or footer. It does not read scan results yet. Free.",
  openGraph: {
    title: "axle accessibility badge",
    description:
      "A free shield naming the standard you work to. Not proof of conformance.",
    type: "article",
  },
  alternates: { canonical: "/badge" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
