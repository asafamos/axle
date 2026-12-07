import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "axle for ADA defense / plaintiff law firms — recommend it to clients",
  description:
    "How a CI accessibility scanner can support the ongoing-compliance part of an ADA Title III settlement: dated per-PR scan reports, what axle does and does not provide, and a drafting starting point for monitoring language. Not legal advice.",
  keywords: [
    "ADA Title III defense",
    "ADA settlement compliance",
    "consent decree accessibility",
    "ADA lawyer tool",
    "WCAG settlement evidence",
    "axle",
  ],
  openGraph: {
    title: "axle for ADA defense / plaintiff law firms",
    description:
      "Dated CI scan reports for the ongoing-compliance part of an ADA settlement. Not legal advice.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/lawyers" },
};

export default function LawyersPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          For: ADA Title III defense + plaintiff law firms
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Dated CI scan reports for the ongoing-compliance part of a settlement
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          When a website-accessibility ADA case settles, the settlement or consent
          decree often sets remediation timelines and ongoing-compliance
          obligations. Where it does, the defendant&apos;s side may have to
          demonstrate months later that they actually did the work. A CI scanner such as axle produces dated, repeatable scan
          reports that can support that demonstration; it does not replace an
          audit.
        </p>

        <p className="mt-3 text-lg text-slate-700">
          Counsel can point clients at any CI scanner for the
          continuous-monitoring piece between audits. This page explains what
          axle does and does not provide.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#defense">For defense counsel</a></li>
            <li><a className="hover:underline" href="#plaintiff">For plaintiff counsel</a></li>
            <li><a className="hover:underline" href="#consent-decree">Consent-decree-friendly language</a></li>
            <li><a className="hover:underline" href="#evidence">What axle produces</a></li>
          </ol>
        </nav>

        <section id="defense" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">For defense counsel</h2>
          <p className="mt-3 text-slate-700">
            Your client just got served. They&apos;re weighing settlement vs
            litigation. Settlement terms differ from
            case to case, and often include:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Remediation of the cited violations by agreed dates.</li>
            <li>An accessibility audit by a certified third party.</li>
            <li>Ongoing compliance monitoring with periodic reports.</li>
            <li>An accessibility statement with named contact and escalation channel.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            axle can help with item 3. The client installs axle&apos;s GitHub
            Action; every PR is scanned automatically and produces a dated JSON
            and Markdown report the client can download, archive and attach to
            the periodic reports (GitHub deletes workflow artifacts after the
            repository&apos;s retention period). It does not replace the third-party audit in
            item 2, and the statement generator produces a Hebrew statement
            (Israeli regulation 35) only; an English one is not built yet. The
            Action is free; hosted AI fixes start at $19/mo.
          </p>
          <p className="mt-3 text-slate-700">
            See the{" "}
            <Link href="/ada-demand-letter" className="underline">
              first-48-hours playbook
            </Link>{" "}
            for the engineering-side checklist your client can hand their
            CTO.
          </p>
        </section>

        <section id="plaintiff" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">For plaintiff counsel</h2>
          <p className="mt-3 text-slate-700">
            The risk in plaintiff-side settlement is the defendant agrees to
            remediate, then quietly regresses six months later. By then the
            settlement is closed, your client has moved on, and the next
            plaintiff has to start over.
          </p>
          <p className="mt-3 text-slate-700">
            A CI-monitoring obligation in the consent decree gives both sides a
            concrete, checkable standard: dated per-PR scan reports show whether
            the defendant stayed within the agreed threshold. Whether any report
            can be used as evidence is for counsel and the court to decide;
            axle&apos;s reports are ordinary files the defendant produces, not
            independently timestamped records.
          </p>
        </section>

        <section id="consent-decree" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Consent-decree-friendly language
          </h2>
          <p className="mt-3 text-slate-700">
            Drop-in clause for the Continuous Monitoring section of an ADA
            Title III consent decree. Adapt to your jurisdiction:
          </p>
          <pre tabIndex={0} className="mt-3 overflow-x-auto rounded-md border border-slate-200 bg-white p-4 text-xs text-slate-800">
{`§X.X CONTINUOUS COMPLIANCE MONITORING

Defendant shall implement automated WCAG 2.1 AA conformance scanning
on every code deployment to its primary consumer-facing web property
(the "Site"), beginning no later than thirty (30) days after entry of
this Decree.

Acceptable automated scanning solutions include but are not limited to
axle (axlescan.com), Pa11y, Deque axe DevTools, or any other
tool that:

  (a) evaluates the Site against the WCAG 2.1 AA success criteria using
      a publicly-documented engine;
  (b) produces dated, reproducible scan reports retained for the
      duration of this Decree;
  (c) flags new violations introduced by code changes within seven (7)
      days of merge.

Defendant shall produce scan reports to Plaintiff or Plaintiff's
counsel upon written request, with no more than one (1) such request
per quarter. Reports may be redacted to protect proprietary code
patterns but shall not be redacted as to the rule violated, severity,
or affected URL pattern.`}
          </pre>
          <p className="mt-3 text-slate-700">
            This language is provided as a starting point for your own legal
            judgement. We are not your lawyers and this is not legal advice.
            Adapt to the jurisdiction and the facts of the case.
          </p>
        </section>

        <section id="evidence" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            What axle produces
          </h2>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li><strong>Per-PR scan reports</strong>, dated and repeatable. JSON + Markdown, kept by the client.</li>
            <li><strong>Shareable scan links</strong> at <code>/r/&lt;id&gt;</code>, stored on our servers for 30 days. They are not independently timestamped and not tamper-evident.</li>
            <li><strong>Per-rule violation breakdown</strong> with WCAG references, useful as input to a VPAT.</li>
            <li><strong>Compare runs over time</strong> using the reports the client keeps. axle does not store a scan history for you today.</li>
            <li><strong>Hebrew statement generator</strong> ({" "}
              <Link href="/statement" className="underline">
                /statement
              </Link>
              ) for Israeli regulation 35, including a named accessibility contact. There is no English or other-language generator yet.
            </li>
          </ol>
        </section>
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Why this is different from referring to overlay widgets
          </h2>
          <p className="mt-3 text-slate-700">
            Some firms have recommended overlay widgets (accessiBe, UserWay,
            AudioEye) to clients during settlement. That carries risk:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>The FTC required accessiBe to pay $1M over deceptive compliance claims (January 2025).</li>
            <li>An overlay changes the page after it loads; it cannot supply what it does not know, such as what an image shows or what a control is for.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            A CI scanner (axle, Pa11y, or Deque axe) that points at the code to
            fix is the safer path. See the full overlay analysis at{" "}
            <Link href="/why-not-overlay" className="underline">
              /why-not-overlay
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 flex flex-wrap gap-3">
          <a
            href="mailto:info@axlescan.com?subject=axle%20-%20question%20from%20counsel"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
          >
            Email a question
          </a>
          <Link
            href="/ada-demand-letter"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
          >
            First-48-hours client playbook →
          </Link>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> we are not your lawyers, and nothing
            on this page is legal advice. Sample consent-decree language is
            provided as a drafting starting point; adapt to your jurisdiction
            and the facts of your case.
          </p>
          <p className="mt-3">Updated: 1 December 2026.</p>
        </footer>
      </article>
    </main>
  );
}
