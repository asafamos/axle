import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sites that pass the axle scan — a small curated list",
  description:
    "A short, manually curated list of sites whose automated axle scan shows no WCAG 2.2 AA violations. It is not a certification and applications are not open yet.",
  // Not open for submissions and not a certification: keep it out of search results.
  robots: { index: false, follow: true },
  alternates: { canonical: "/certified" },
};

const listed: { domain: string; description: string; checkedAt: string }[] = [
  {
    domain: "axlescan.com",
    description:
      "axle's own site. The same scanner runs on every pull request and every night.",
    checkedAt: "2026-12-01",
  },
];

export default function CertifiedPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          Curated list
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Sites that pass the axle scan
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          This is a short list, curated by hand, of sites whose automated axle
          scan currently shows no WCAG 2.2 AA violations. It is{" "}
          <strong>not a certification</strong>: automated scans find only part of
          the issues on a site, and a passing scan is a snapshot of one day.
        </p>
        <p className="mt-3 text-slate-700">
          Applications are not open yet and nothing here is verified
          automatically. If you would like to be considered when we open it,
          email{" "}
          <a className="underline" href="mailto:info@axlescan.com?subject=axle%20list">
            info@axlescan.com
          </a>
          .
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">Listed today</h2>
          <ul className="mt-4 space-y-3">
            {listed.map((s) => (
              <li
                key={s.domain}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="font-semibold text-slate-900">{s.domain}</div>
                <p className="mt-1 text-sm text-slate-700">{s.description}</p>
                <p className="mt-1 text-xs text-slate-600">
                  Last checked by hand: {s.checkedAt}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 text-sm text-slate-600">
          Want to see what a scan finds on your own site?{" "}
          <Link href="/free-scan" className="underline">
            Run a free scan
          </Link>
          . axle provides remediation assistance and does not issue compliance
          certificates.
        </p>
      </article>
    </main>
  );
}
