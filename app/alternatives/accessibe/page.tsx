import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "axle vs accessiBe — the overlay-free alternative",
  description:
    "Looking for an alternative to accessiBe after the $1M FTC order? axle fixes accessibility in source code, generates lawyer-ready artifacts, and never injects overlay widgets. Free to start.",
  keywords: [
    "accessiBe alternative",
    "accessibility overlay alternative",
    "WCAG compliance without widget",
    "FTC accessiBe",
    "real accessibility fixes",
    "EAA compliance",
  ],
  alternates: { canonical: "/alternatives/accessibe" },
  openGraph: {
    title: "axle vs accessiBe — overlay-free accessibility compliance",
    description:
      "Real code fixes. Lawyer-ready artifacts. Built for the EAA 2025 + ADA era. No overlay widget.",
    type: "article",
  },
};

export default function AccessibeAlternativePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Comparison
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            axle is the overlay-free alternative to accessiBe.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            In January 2025 the FTC announced an order requiring accessiBe to pay <strong>$1 million</strong> over deceptive claims that its AI-powered widget could make any website WCAG compliant. A script layered on a page does not change the source code underneath.
          </p>
          <p className="mt-3 max-w-2xl text-slate-700">
            axle takes the opposite approach: every accessibility violation gets proposed as a
            real source-code diff, reviewed by a human, and merged through your normal PR flow.
            No runtime JavaScript injected into your visitors&apos; browsers. No compliance
            theatre.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#pricing"
              className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Start free
            </Link>
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Install the GitHub Action
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900">Side-by-side</h2>
          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-5 py-3 font-semibold text-slate-700">
                    Dimension
                  </th>
                  <th className="px-5 py-3 font-semibold text-slate-700">
                    accessiBe
                  </th>
                  <th className="px-5 py-3 font-semibold text-emerald-700">
                    axle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <Row
                  dim="Fix mechanism"
                  theirs="Runtime JavaScript overlay injected on every page load"
                  ours="Source-code PR diffs, merged through your normal review process"
                  theirsWarn
                />
                <Row
                  dim="Legal posture"
                  theirs="FTC order (Jan 2025, final Apr 2025) required a $1M payment over deceptive claims"
                  ours="Explicit 'remediation assistance' language, no certification claim"
                  theirsWarn
                />
                <Row
                  dim="Screen-reader user impact"
                  theirs="Some blind and low-vision users report clashes with their screen reader (2024 study)"
                  ours="Zero runtime impact on your users — the fixes live in your code"
                />
                <Row
                  dim="Reports you can archive"
                  theirs="Monthly audit report, downloadable as PDF from their portal"
                  ours="JSON and Markdown reports from every CI run, yours to keep"
                />
                <Row
                  dim="Pricing (small site)"
                  theirs="$490 / year starting tier"
                  ours="Free — unlimited scans, bring your own API key for AI fixes"
                />
                <Row
                  dim="Pricing (paid plan)"
                  theirs="$1,490 / year (Growth, up to 30,000 visits/month), self-serve"
                  ours="$19 / month for one website, self-serve, cancel anytime"
                />
                <Row
                  dim="Hebrew compliance (חוק שוויון)"
                  theirs="Publishes an IS 5568 guide; check its statement against תקנה 35 yourself"
                  ours="Free Hebrew generator for a draft תקנה 35 statement that you complete and check"
                />
                <Row
                  dim="Compliance badge"
                  theirs="Their widget; its fixes do not change your source code"
                  ours="Optional shields-style badge, just a PNG/SVG link — zero client JS"
                />
                <Row
                  dim="How it reaches your site"
                  theirs="Paste a script tag, trust the overlay"
                  ours="GitHub Action on PR, CLI, Netlify plugin, or hosted web scan"
                />
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-6 py-16 text-white">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">
            Why look for an alternative to accessiBe?
          </h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            If you&apos;re here, it&apos;s probably because:
          </p>
          <ul className="mt-6 space-y-3 text-slate-200">
            <li className="flex gap-3">
              <span className="text-emerald-400">✓</span>
              Legal or compliance forwarded you the FTC settlement and asked what
              we&apos;re doing about it.
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400">✓</span>
              A customer with assistive tech filed a complaint about the overlay
              breaking their flow.
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400">✓</span>
              The European Accessibility Act has applied since June 2025, and the services you sell to EU consumers may now have to meet its accessibility requirements.
            </li>
            <li className="flex gap-3">
              <span className="text-emerald-400">✓</span>
              Your engineering team refuses to keep an opaque third-party script on
              every page.
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#pricing"
              className="rounded-md bg-white px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
            >
              Start on axle (free)
            </Link>
            <Link
              href="/"
              className="rounded-md border border-slate-700 px-5 py-2 text-sm text-slate-200 hover:bg-slate-800"
            >
              Scan a URL first
            </Link>
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 text-center text-xs text-slate-500">
        axle provides remediation assistance, not a compliance certificate. Sources: FTC
        settlement <span className="font-mono">In the Matter of accessiBe, Inc.</span> (FTC), Jan 2025; W3C WCAG
        2.1 / 2.2; European Accessibility Act (EU 2019/882).
      </footer>
    </main>
  );
}

function Row({
  dim,
  theirs,
  ours,
  theirsWarn,
}: {
  dim: string;
  theirs: string;
  ours: string;
  theirsWarn?: boolean;
}) {
  return (
    <tr>
      <td className="px-5 py-4 font-medium text-slate-900">{dim}</td>
      <td
        className={`px-5 py-4 text-sm ${
          theirsWarn ? "text-red-700" : "text-slate-700"
        }`}
      >
        {theirs}
      </td>
      <td className="px-5 py-4 text-sm text-emerald-900">{ours}</td>
    </tr>
  );
}
