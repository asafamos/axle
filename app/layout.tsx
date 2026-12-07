import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UtmTracker } from "./utm-tracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// axle.dev was the originally-planned brand domain but was never registered
// (DNS doesn't resolve as of 2026-04-27). Fall back to the live deployment so
// canonical / OG / sitemap still produce valid URLs even if NEXT_PUBLIC_SITE_URL
// is somehow unset at build time.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://axlescan.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "axle — a11y / WCAG 2.2 AA accessibility CI for every PR",
    template: "%s · axle",
  },
  description:
    "a11y CI for the modern web: scan every PR for WCAG 2.1 / 2.2 AA violations with axe-core, generate code fix suggestions via Claude, keep JSON and Markdown reports. Built for EAA 2025, ADA Title III, Section 508, and Israeli תקנה 35. Not an overlay widget.",
  keywords: [
    "a11y",
    "accessibility",
    "WCAG",
    "WCAG 2.2",
    "WCAG 2.2 AA",
    "a11y CI",
    "a11y testing",
    "accessibility CI",
    "accessibility testing",
    "axe-core",
    "axe",
    "EAA",
    "EAA 2025",
    "EAA compliance",
    "ADA",
    "ADA compliance",
    "ADA Title III",
    "Section 508",
    "EN 301 549",
    "GitHub Action",
    "pull request accessibility",
    "Hebrew accessibility statement",
    "תקנה 35",
    "הצהרת נגישות",
  ],
  applicationName: "axle",
  authors: [{ name: "axle" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "axle",
    title: "axle — a11y / WCAG 2.2 AA accessibility CI for every PR",
    description:
      "Ship accessible code, automatically. Every PR scanned for a11y / WCAG violations, source-code fixes proposed via Claude, JSON and Markdown reports included.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "axle — a11y / WCAG 2.2 AA accessibility CI for every PR",
    description:
      "Ship accessible code, automatically. Every PR scanned for a11y / WCAG violations, source-code fixes proposed via Claude.",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "axle",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cross-platform",
      url: SITE_URL,
      description:
        "Automated WCAG 2.1 / 2.2 AA testing for web apps. A GitHub Action scans every PR and can propose code fixes via Claude (with your own Anthropic key); an npm CLI and Netlify, Cloudflare Pages and Vercel build plugins run the same checks. For teams working toward EAA 2025, ADA, and Israeli תקנה 35.",
      offers: [
        {
          "@type": "Offer",
          name: "Open",
          price: "0",
          priceCurrency: "USD",
          description: "Unlimited scans on 1 repo, PR comments, Hebrew statement generator, BYO Anthropic key.",
        },
        {
          "@type": "Offer",
          name: "Team",
          price: "49",
          priceCurrency: "USD",
          description: "Hosted AI fixes, up to 10 repos, a published statement URL, email support.",
        },
        {
          "@type": "Offer",
          name: "Business",
          price: "299",
          priceCurrency: "USD",
          description: "Unlimited repos and priority email support.",
        },
      ],
      featureList: [
        "WCAG 2.1 / 2.2 AA scanning via axe-core 4.11",
        "Claude Sonnet code-fix suggestions in PR comments",
        "GitHub Action, npm CLI, Netlify, Cloudflare Pages, Vercel plugins",
        "Hebrew accessibility statement generator (Israeli regulation 35)",
        "No runtime overlay widget injection",
      ],
    },
    {
      "@type": "Organization",
      name: "axle",
      url: SITE_URL,
      logo: `${SITE_URL}/opengraph-image`,
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is axle and how is it different from an accessibility overlay widget?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "axle is a compliance CI: it scans every pull request for WCAG 2.1/2.2 AA violations using axe-core 4.11, then suggests code fixes via Claude Sonnet inside the PR comment. It never injects JavaScript into the served page — the opposite of an overlay widget. Overlay widgets (accessiBe, UserWay, AudioEye) inject runtime ARIA over broken HTML; the FTC required accessiBe to pay $1M over deceptive claims (January 2025), and a script added over broken HTML cannot supply information it does not have.",
          },
        },
        {
          "@type": "Question",
          name: "Is axle compliant with EAA 2025, ADA, and Israeli תקנה 35?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "axle is a tool for teams seeking compliance with those regulations. It runs automated WCAG 2.1 / 2.2 AA checks with axe-core 4.11, the usual technical reference point, and gives you scan reports you can keep. No tool makes a site compliant by itself: Deque found automated testing covers about 57% of issues by volume, and a person still needs to check the rest.",
          },
        },
        {
          "@type": "Question",
          name: "How much does axle cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Open plan is free forever: unlimited scans on one repository, PR comments, Hebrew statement generator, and bring-your-own Anthropic API key for AI fixes. Team plan is $49/month: hosted AI fixes, up to 10 repos, a published statement URL, email support. Business plan is $299/month: unlimited repos and priority email support. No seat counts on any plan.",
          },
        },
        {
          "@type": "Question",
          name: "Where does axle run — is it a SaaS I need to sign up for?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "axle ships as a GitHub Action, an npm CLI (axle-cli), and plugins for Netlify, Cloudflare Pages, Vercel, and WordPress. For the free tier and CI pipelines, scans run on your own infrastructure (GitHub runner, Netlify build, etc.) using the open-source axe-core engine — no signup. The hosted service at axlescan.com is used by the web scan form, hosted AI fixes, published statement URLs, and the MCP, Slack and editor integrations; the npm CLI also sends an anonymous usage ping, which AXLE_NO_TELEMETRY=1 turns off.",
          },
        },
        {
          "@type": "Question",
          name: "Does axle support Hebrew accessibility statements for Israeli תקנה 35?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Yes. The Hebrew statement generator at axlescan.com/statement runs locally in your browser and produces a draft statement for Israeli regulation 35. No signup, no upload — the form stays on your device. With a paid plan you can also publish the statement at a permanent public URL (axlescan.com/s/<id>) to reference in disclosure documents.",
          },
        },
        {
          "@type": "Question",
          name: "What's the difference between axle's GitHub Action and the npm CLI?",
          acceptedAnswer: {
            "@type": "Answer",
            text:
              "Same axe-core engine, different delivery surface. The GitHub Action integrates directly into PR workflows, adds a sticky PR comment, and fails the check when violations cross the threshold. The npm CLI (axle-cli) runs anywhere Node.js runs — local dev, other CI systems (GitLab, Jenkins, CircleCI), cron jobs, or manual scans. Output format is identical JSON + markdown between them.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <UtmTracker />
        {children}
      </body>
    </html>
  );
}
