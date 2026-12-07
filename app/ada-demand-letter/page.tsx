import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "I got an ADA demand letter — what to do in the first 48 hours",
  description:
    "Practical first-48-hours playbook for US businesses hit with an ADA Title III website accessibility demand letter. What to do, what not to do, what lawyers will want, what scan evidence to pull.",
  keywords: [
    "ADA demand letter",
    "ADA website lawsuit response",
    "ADA Title III demand letter",
    "website accessibility lawsuit",
    "WCAG demand letter response",
    "accessibility audit evidence",
    "axle",
  ],
  openGraph: {
    title: "I got an ADA demand letter — the first 48 hours",
    description:
      "A practical playbook for US businesses hit with an ADA Title III website accessibility demand letter.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/ada-demand-letter" },
};

export default function ADADemandLetterPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
          Emergency playbook · ADA Title III
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          I got an ADA demand letter — what to do in the first 48 hours
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          An ADA Title III website-accessibility demand letter lands in your inbox or
          on the registered agent&apos;s desk. The letter cites WCAG violations on your
          site, claims discriminatory design, and demands remediation + attorney fees.
          What you do in the first 48 hours materially changes the cost of resolving
          this. Here&apos;s the playbook — written for founders and engineering leads,
          not legal teams.
        </p>

        <div className="mt-6 rounded-lg border-l-4 border-rose-500 bg-rose-50 p-4 text-sm text-rose-900">
          <strong>This is not legal advice.</strong> Consult an attorney experienced in ADA Title III in
          your jurisdiction immediately. What follows is the engineering-side
          playbook your attorney will ask you to execute in parallel.
        </div>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#dont">What NOT to do</a></li>
            <li><a className="hover:underline" href="#hour-0">Hour 0 — preserve the evidence</a></li>
            <li><a className="hover:underline" href="#hour-4">Hour 4 — scan and inventory</a></li>
            <li><a className="hover:underline" href="#hour-8">Hour 8 — engage counsel</a></li>
            <li><a className="hover:underline" href="#hour-24">Hour 24 — remediation plan</a></li>
            <li><a className="hover:underline" href="#hour-48">Hour 48 — CI + statement</a></li>
            <li><a className="hover:underline" href="#landscape">The lawsuit landscape</a></li>
            <li><a className="hover:underline" href="#mistakes">Typical mistakes that make it worse</a></li>
          </ol>
        </nav>

        <section id="dont" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">What NOT to do</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Do not install an accessibility overlay widget in a panic.</strong>{" "}
              A widget does not fix the underlying problems a letter lists, and the
              FTC required accessiBe to pay $1M (January 2025) for deceptive claims about what
              its tool could do.
            </li>
            <li>
              <strong>Do not reply directly to the plaintiff&apos;s attorney</strong>{" "}
              without counsel.
            </li>
            <li>
              <strong>Do not modify the accessed pages before documenting them.</strong>{" "}
              You need a snapshot of the site as the plaintiff saw it. Fix later.
            </li>
            <li>
              <strong>Do not assume it&apos;s a scam.</strong> Even when the letter
              reads boilerplate, the underlying ADA exposure is real. The mill approach
              is a feature, not a fraud.
            </li>
            <li>
              <strong>Do not ignore the timeline.</strong> Check the response date stated in the letter and send it to counsel the same day.
            </li>
          </ul>
        </section>

        <section id="hour-0" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Hour 0 — preserve the evidence
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li>
              <strong>Archive the current live site.</strong> Submit the landing page
              and the specific URLs cited to the <a className="underline" href="https://web.archive.org/save" target="_blank" rel="noopener">Wayback Machine Save Page Now</a>. This
              creates a third-party-timestamped snapshot that can&apos;t be
              retroactively altered.
            </li>
            <li>
              <strong>Screenshot everything.</strong> Full-page screenshots of the
              cited URLs, the checkout flow, the login flow. macOS:{" "}
              <code>Cmd+Shift+5</code>. Linux: <code>scrot --full</code>.
            </li>
            <li>
              <strong>Save the rendered HTML.</strong> View source on the cited pages
              and save the HTML to a dated folder. This is your authoritative record of
              what the served markup was on the date of the demand.
            </li>
            <li>
              <strong>Retain the letter itself.</strong> Scan it if paper. Do not
              annotate or reformat.
            </li>
            <li>
              <strong>Capture analytics for the cited pages.</strong> Session volume,
              bounce rate, conversion metrics. Useful later for proportionality
              arguments.
            </li>
          </ol>
        </section>

        <section id="hour-4" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Hour 4 — scan and inventory
          </h2>
          <p className="mt-3 text-slate-700">
            You need to understand what the plaintiff is actually seeing. Reproduce the findings with a scanner such as axe-core (open source, same engine axle uses) or WAVE (WebAIM).
          </p>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li>
              <strong>Run axe-core against the cited pages</strong> using the{" "}
              <Link href="/" className="underline">
                homepage scan form
              </Link>{" "}
              or the CLI:{" "}
              <code>npx axle-cli scan https://your-site.com</code>.
            </li>
            <li>
              <strong>Save the full JSON output</strong>. Per cited URL, capture the
              rule ID, severity, node count, target selector, and HTML snippet.
              Anchor every claim in the letter to a specific rule in your scan.
            </li>
            <li>
              <strong>Compare against the letter&apos;s allegations.</strong> For each violation cited, check: are they real? Are they
              still present? Were some misidentified?
            </li>
            <li>
              <strong>Add to the inventory any violations the letter missed.</strong>{" "}
              Your counsel will want the complete picture, not just what was cited.
            </li>
          </ol>
          <p className="mt-3 text-slate-700">
            The scan output is evidence in two directions: it documents what needs
            fixing and it anchors any future &ldquo;this was already remediated&rdquo;
            claim in timestamped data.
          </p>
        </section>

        <section id="hour-8" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Hour 8 — engage counsel
          </h2>
          <p className="mt-3 text-slate-700">
            If you don&apos;t already have an attorney, now is the time. What to look
            for:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>ADA Title III experience specifically.</strong> General
              employment or litigation counsel will likely refer out. Ask about
              comparable matters in the last 24 months.
            </li>
            <li>
              <strong>Jurisdiction match.</strong> In 2025, New York and Florida drove most ADA digital accessibility lawsuits (UsableNet); California cases are mostly filed in state court.
              Counsel admitted in the plaintiff&apos;s filing venue is essential.
            </li>
            <li>
              <strong>Willingness to negotiate vs. litigate.</strong> Ask how they weigh settling against litigating, and what each is likely to cost in your case.
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            Counsel will usually handle the response letter directly. Your job is to
            give them the technical facts: the scan, the inventory, the remediation
            plan, and the CI evidence that the regressions won&apos;t recur.
          </p>
        </section>

        <section id="hour-24" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Hour 24 — remediation plan
          </h2>
          <p className="mt-3 text-slate-700">
            By hour 24 you should have a written remediation plan with real dates.
            Typical structure:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li><strong>Cited violations</strong> — remediate within 30 days.</li>
            <li><strong>Critical/serious axe-core severities not cited</strong> — remediate within 60 days.</li>
            <li><strong>Moderate/minor severities</strong> — remediate within 90-120 days.</li>
            <li><strong>Human audit</strong> — scheduled with a certified auditor (for example IAAP WAS or CPWA certified) within 60 days. Covers what automation misses (Deque found automated testing covered 57% of issues by volume).</li>
            <li><strong>CI gate</strong> — pre-merge accessibility check deployed within 14 days to prevent regressions.</li>
          </ol>
          <p className="mt-3 text-slate-700">
            A dated plan gives counsel something concrete to put in the response, and the CI gate shows how you intend to prevent regressions.
          </p>
        </section>

        <section id="hour-48" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Hour 48 — CI + statement
          </h2>
          <p className="mt-3 text-slate-700">
            By hour 48 two pieces of long-term infrastructure should be in place:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>
              <strong>CI pipeline scanning every PR</strong> for WCAG 2.1 AA
              regressions. Install the{" "}
              <a
                className="underline"
                href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
                target="_blank"
                rel="noopener"
              >
                axle GitHub Action
              </a>{" "}
              (or equivalent). Run it on main. Run it on every PR. This creates a
              continuous evidence trail.
            </li>
            <li>
              <strong>Published accessibility statement</strong> at{" "}
              <code>/accessibility</code> with conformance status, named contact
              (email + phone), assessment methodology, preparation date. Use the{" "}
              <Link href="/statement" className="underline">
                statement generator
              </Link>{" "}
              to produce the markup.
            </li>
          </ol>
          <p className="mt-3 text-slate-700">
            Have both live before the response letter goes out.
          </p>
        </section>

        <section id="landscape" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">The lawsuit landscape</h2>
          <p className="mt-3 text-slate-700">
            Context to calibrate severity: UsableNet counted more than 5,000 ADA digital accessibility lawsuits in 2025: 3,195 in federal court and 1,919 in New York and California state courts. Where they concentrate:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>SDNY / EDNY (New York)</strong> — highest filing volume; New York courts have accepted claims against online-only businesses.</li>
            <li><strong>California (mostly state court, e.g. Los Angeles Superior Court)</strong> — the Unruh Civil Rights Act adds statutory damages of not less than $4,000 per offense (Civ. Code §52(a)).</li>
            <li><strong>SD FL (Florida)</strong> — volume rose again in 2025 (UsableNet).</li>
            <li><strong>Federal courts in Illinois and Pennsylvania</strong> — emerging.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            The most-targeted industries: e-commerce (~70% of filings), food service (21%) and healthcare (2%), per UsableNet&apos;s 2025 report. By platform, EcomBack&apos;s 2025 report puts Shopify at 33% of suits, WordPress at 20%, Salesforce at 4% and Magento at 4%.
          </p>
          <p className="mt-3 text-slate-700">
            Ask your counsel what comparable matters have cost.
          </p>
        </section>

        <section id="mistakes" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Typical mistakes that make it worse
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Installing an overlay after the letter arrives.</strong> It does not remove the cited barriers: EcomBack counted 983 suits (24.9%) in 2025 against sites that had a widget.
            </li>
            <li>
              <strong>Replying &ldquo;we&apos;re working on it&rdquo; without dates.</strong>{" "}
               Always pair commitments with
              specific remediation dates backed by an engineering plan.
            </li>
            <li>
              <strong>Partial fixes without CI</strong>. Fixing the cited pages and
              leaving the rest of the site untouched leaves you exposed: UsableNet found 45% of 2025 federal cases targeted companies that had been sued before. A CI gate helps stop regressions.
            </li>
            <li>
              <strong>Assuming a manual audit PDF is enough.</strong> A human audit
              from Q1 2025 doesn&apos;t prove the site was accessible in Q4 2025.
              Continuous CI evidence does.
            </li>
            <li>
              <strong>Not publishing a statement.</strong> A published statement with
              named contact and escalation path gives users a way to report barriers. Publish it proactively.
            </li>
          </ul>
        </section>

        <section className="mt-12 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold text-slate-900">
            What axle does, specifically, for this scenario
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Scans the cited pages and returns a rule-by-rule inventory matched to the letter&apos;s allegations.</li>
            <li>Proposes Claude-generated source-code fixes as PR suggestions — your team reviews and merges.</li>
            <li>Installs as a GitHub Action that gates every future PR against regressions (a dated record you can give counsel).</li>
            <li>Drafts a Hebrew accessibility statement (Israeli regulation 35) with a contact person and ways to report a problem; an English one is not built yet.</li>
            <li>Publishes your statement at a permanent public URL (paid plans) that you can reference in a settlement. It is an ordinary web page, not a signed or third-party-timestamped record.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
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
              Statement generator
            </Link>
            <Link
              href="/why-not-overlay"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Why NOT to install an overlay →
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> this is an engineering-side playbook. It is
            not legal advice. ADA exposure varies by jurisdiction, letter content,
            and the specific facts of your site. Consult an attorney experienced in ADA Title III
            immediately upon receiving a demand letter.
          </p>
          <p className="mt-3">
            Updated: 22 April 2026. Factual corrections:{" "}
            <a className="underline" href="mailto:info@axlescan.com">
              info@axlescan.com
            </a>
            .
          </p>
        </footer>
      </article>
    </main>
  );
}
