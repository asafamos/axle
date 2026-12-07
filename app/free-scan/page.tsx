import type { Metadata } from "next";
import Link from "next/link";
import FreeScanForm from "./form";

export const metadata: Metadata = {
  title: "Free accessibility scan — WCAG 2.2 AA results by email",
  description:
    "Free automated WCAG 2.2 AA accessibility scan of one page. Enter your URL, see the issues by severity and get them by email with a link to the full list. No signup, no credit card.",
  keywords: [
    "free accessibility scan",
    "free WCAG scan",
    "free a11y scan",
    "free accessibility checker",
    "WCAG 2.2 AA test",
    "accessibility audit free",
    "axle",
  ],
  openGraph: {
    title: "Free a11y / WCAG 2.2 AA scan — results by email",
    description:
      "Enter your URL and get the automated WCAG 2.2 AA findings by email. No signup.",
    type: "website",
    locale: "en_US",
  },
  alternates: { canonical: "/free-scan" },
};

export default function FreeScanPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Free · no signup · no credit card
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Free WCAG 2.2 AA accessibility scan
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Enter your URL. axle scans that page with the WCAG 2.1 / 2.2 A and AA
          rules in axe-core 4.11, shows the results here and emails them to you.
        </p>

        <div className="mt-8 rounded-lg border border-emerald-200 bg-white p-6 shadow-sm">
          <FreeScanForm />
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">What&apos;s in the report</h2>
          <ul className="mt-4 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Counts by severity</strong> — critical, serious, moderate,
              minor.
            </li>
            <li>
              <strong>Each issue</strong> — rule ID, a short description, how many
              elements are affected, and a link explaining how to fix it. The email
              lists the first 12 issue types.
            </li>
            <li>
              <strong>A link to the full list</strong> — with the WCAG criteria,
              kept for 30 days.
            </li>
          </ul>
        </section>

        <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">What this is and isn&apos;t</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Is</strong>: an automated scan with axe-core 4.11, the same
              engine Microsoft Accessibility Insights and Google Lighthouse use.
            </li>
            <li>
              <strong>Isn&apos;t</strong>: a human audit. Deque found automated
              testing covers about 57% of issues by volume. The rest needs a person.
            </li>
            <li>
              <strong>Isn&apos;t</strong>: a compliance certificate. A clean
              result does not show that a site meets any law.
            </li>
            <li>
              <strong>Isn&apos;t</strong>: an overlay widget. axle never ships
              JavaScript to your visitors. The scan reads the page as a browser renders it.
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">After the report</h2>
          <p className="mt-3 text-slate-700">
            To keep problems from coming back between audits:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Install the GitHub Action</strong> on your main repo. It scans
              every PR and blocks merges on serious-severity regressions. Free tier
              covers 1 repo.
            </li>
            <li>
              <strong>Israeli site?</strong> The free generator drafts a Hebrew
              accessibility statement for תקנה 35.
            </li>
            <li>
              <strong>Upgrade to Team ($49/mo)</strong> if you want hosted AI fixes,
              up to 10 repos and a published statement URL.
            </li>
          </ol>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              target="_blank"
              rel="noopener"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Install the GitHub Action →
            </a>
            <Link
              href="/statement"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Hebrew statement generator
            </Link>
            <Link
              href="/web-accessibility-audit"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Audit guide
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            Privacy: the URL you submit is scanned once and the report is emailed to
            you. We do not share your URL or email. See{" "}
            <Link href="/privacy" className="underline">
              privacy policy
            </Link>
            .
          </p>
        </footer>
      </article>
    </main>
  );
}
