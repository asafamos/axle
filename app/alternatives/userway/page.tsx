import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "axle vs UserWay — real fixes, not an overlay widget",
  description:
    "UserWay widget injects JavaScript over broken HTML and doesn't fix source-level accessibility. axle scans every PR, suggests source-code fixes via Claude, and produces lawyer-ready compliance artifacts.",
  keywords: [
    "UserWay alternative",
    "accessibility widget alternative",
    "UserWay WCAG compliance",
    "real WCAG fixes",
    "EAA 2025 alternative",
    "axle",
  ],
  alternates: { canonical: "/alternatives/userway" },
  openGraph: {
    title: "axle vs UserWay — the source-code alternative",
    description:
      "Real code fixes in every PR. Lawyer-ready artifacts. No overlay widget.",
    type: "article",
  },
};

export default function UserWayAlternativePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Comparison
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            axle is the source-code alternative to UserWay.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            UserWay sells an accessibility overlay: a JavaScript widget that tries to
            retrofit accessibility over broken HTML at runtime. The same category of
            product cost accessiBe a <strong>$1 million FTC settlement</strong> in
            January 2025 for deceptive compliance claims. UsableNet reports that many 2024 lawsuits against sites with a widget <em>cited its features as barriers</em>.
          </p>
          <p className="mt-4 max-w-2xl text-slate-700">
            axle takes the opposite approach: scan in CI, propose source-code fix diffs
            via Claude, generate the legal artifacts your compliance officer needs.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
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
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-3"></th>
                  <th className="px-4 py-3">UserWay widget</th>
                  <th className="px-4 py-3 bg-emerald-50 font-semibold text-emerald-900">
                    axle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 font-medium">What it does</td>
                  <td className="px-4 py-3 text-slate-700">
                    Injects JS at runtime, attempts to add ARIA / adjust contrast / alter
                    keyboard behaviour on top of existing HTML
                  </td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">
                    Scans in CI, proposes source-code diffs, posts them on your PR, blocks
                    merge on regressions
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Runtime JS on your page</td>
                  <td className="px-4 py-3 text-red-700">Yes — one extra third-party script</td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">No — zero runtime footprint</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Source-level fix suggestions</td>
                  <td className="px-4 py-3 text-slate-700">Its monitoring flags violations and explains the code fixes</td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">
                    Yes — Claude-generated diffs, reviewed before merge
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Legal defence value</td>
                  <td className="px-4 py-3 text-red-700">
                    A widget alone does not make a site conform; the FTC&apos;s 2025 accessiBe settlement was about such claims
                  </td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">
                    Scan reports you can archive + a published statement URL
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Screen-reader experience</td>
                  <td className="px-4 py-3 text-red-700">
                    Some blind and low-vision users report clashes with their screen reader (2024 study)
                  </td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">
                    No runtime interference — improves only what&apos;s fixed at source
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Cost</td>
                  <td className="px-4 py-3 text-slate-700">Free widget; Pro from $490/yr (up to 100k page views/month)</td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">
                    $0 free tier · $19/mo Site (one website)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Works for WP / Shopify / headless</td>
                  <td className="px-4 py-3 text-slate-700">Widget script, theme-agnostic</td>
                  <td className="px-4 py-3 bg-emerald-50/50 text-emerald-900">
                    GitHub Action, npm CLI, Netlify / Cloudflare / Vercel plugins, WP plugin
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">Why we don&apos;t rely on overlays</h2>
          <p className="mt-4 text-slate-700">
            Three things worth knowing:
          </p>
          <ul className="mt-4 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              The <strong>FTC settlement with accessiBe</strong> ($1M, January 2025) over deceptive claims that its AI tool could make any website WCAG compliant.
            </li>
            <li>
              A <strong>2024 study</strong> of blind and low-vision web users
              (Makati, Tigwell and Shinohara, ASSETS 2024) reports that overlays
              sometimes clashed with users&apos; screen readers.
            </li>
            <li>
              <strong>EAA 2025</strong> (applying since 28 June 2025) sets its own accessibility requirements. A widget does not by itself make a site meet them.
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Try axle free for as long as you want.
          </h2>
          <p className="mt-4 text-slate-700">
            Unlimited scans, GitHub Action, Hebrew statement generator, and AI
            fixes with your own Anthropic key — all free. The Site plan ($19/mo) adds
            hosted AI fixes and a published statement URL for one website.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/#pricing"
              className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              See pricing
            </Link>
            <Link
              href="/statement"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Generate a statement
            </Link>
            <Link
              href="/alternatives/accessibe"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              vs accessiBe →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
