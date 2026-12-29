import type { Metadata } from "next";
import Link from "next/link";
import FreeScanForm from "../free-scan/form";

export const metadata: Metadata = {
  title: "EAA 2025 checklist — practical compliance steps for engineering teams",
  description:
    "EAA 2025 compliance checklist: scope assessment, technical conformance to EN 301 549 / WCAG 2.1 AA, accessibility statement, complaint procedure, audit-trail evidence. Per-country transposition pointers (DE, FR, IT, ES, IE, NL, BE, AT, SE, PT, PL, DK).",
  keywords: [
    "EAA 2025 checklist",
    "EAA compliance",
    "European Accessibility Act",
    "EN 301 549 checklist",
    "EU accessibility compliance",
    "WCAG 2.1 EAA",
    "axle",
  ],
  openGraph: {
    title: "EAA 2025 checklist — practical compliance for engineering teams",
    description:
      "Engineering-focused checklist for EAA 2025: scope, technical conformance, statement, evidence, audits.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/eaa-2025-checklist" },
};

const items: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "scope",
    title: "1. Confirm you're in scope",
    body: (
      <>
        <p>
          The EAA applies to consumer-facing products and services placed on the
          EU market on or after <strong>28 June 2025</strong>. In-scope services
          include e-commerce, banking, e-books, electronic communications,
          passenger-transport ticketing, and consumer hardware operating systems.
        </p>
        <p className="mt-2">
          <strong>Microenterprise exemption</strong> per Article 4(5): fewer than
          10 employees <em>and</em> annual turnover / balance sheet under €2M,
          providing services. Product manufacturers are not exempt regardless of
          size. If you&apos;re a non-EU operator selling to EU consumers, you are
          in scope.
        </p>
      </>
    ),
  },
  {
    id: "standard",
    title: "2. Lock in the technical standard: EN 301 549 / WCAG 2.1 AA",
    body: (
      <>
        <p>
          The EAA sets its own accessibility requirements and no harmonised standard
          has been cited for it yet (as of December 2026).{" "}
          <strong>EN 301 549 v3.2.1</strong> is the practical benchmark. For web
          content it includes <strong>WCAG 2.1 Level AA</strong>.
        </p>
        <p className="mt-2">
          EN 301 549 v4.1.1 (WCAG 2.2) was published in September 2026 and awaits
          citation, so building to 2.2 now is sensible.
        </p>
      </>
    ),
  },
  {
    id: "audit",
    title: "3. Run a baseline audit",
    body: (
      <>
        <p>
          Two parts to a credible baseline:
        </p>
        <ul className="mt-2 list-disc space-y-1 ps-6">
          <li>
            <strong>Automated scan</strong> with axe-core 4.11 against your
            homepage, primary conversion path, account pages, and at least one
            example of each template. In Deque&apos;s 2021 study, automated testing
            caught about 57% of accessibility issues by volume. Free here:{" "}
            <Link href="/free-scan" className="underline">
              /free-scan
            </Link>
            .
          </li>
          <li>
            <strong>Human audit</strong> by an IAAP-certified auditor (WAS or
            CPWA) for the rest — semantic alt text, heading order,
            cognitive load, screen-reader experience quality. See the{" "}
            <Link href="/web-accessibility-audit" className="underline">
              audit guide
            </Link>
            .
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "remediate",
    title: "4. Remediate critical and serious findings",
    body: (
      <p>
        Prioritise in severity order: critical (blocks an entire flow for an
        AT user) first, serious (degrades the experience materially) next,
        moderate / minor as backlog. Check custom UI
        controls (variant selectors, custom dropdowns, modals) for correct ARIA
        roles and keyboard handling.
      </p>
    ),
  },
  {
    id: "statement",
    title: "5. Publish an accessibility statement",
    body: (
      <>
        <p>
          Service providers explain, in their terms and conditions or an
          equivalent document, how the service meets the requirements (Annex V),
          including:
        </p>
        <ul className="mt-2 list-disc space-y-1 ps-6">
          <li>A general description of the service in accessible formats.</li>
          <li>Explanations needed to understand how the service works.</li>
          <li>How the relevant accessibility requirements are met.</li>
          <li>Anything your national law adds (Germany, for example, requires naming the market surveillance authority).</li>
        </ul>
        <p className="mt-2">
          The &ldquo;conformance statement&rdquo; template with a status of fully or
          partially compliant belongs to the public-sector directive (2016/2102).
          axle&apos;s{" "}
          <Link href="/statement" className="underline">
            generator
          </Link>{" "}
          is Hebrew only, for Israel.
        </p>
      </>
    ),
  },
  {
    id: "complaint",
    title: "6. Set up a complaint and feedback channel",
    body: (
      <p>
        Member states must follow up complaints about services (Article 23) and
        give consumers a route to courts or authorities (Article 29). Offer a
        monitored contact for accessibility problems, and answer it.
      </p>
    ),
  },
  {
    id: "ci",
    title: "7. Stand up CI to prevent regressions",
    body: (
      <p>
        A CI gate helps stop regressions.
        Install <a className="underline" href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci" target="_blank" rel="noopener">axle&apos;s GitHub Action</a>{" "}
        on your main repo (free) — it scans every PR and fails
        merges on serious-severity regressions. Keep its reports
        as a record of what was found and fixed.
      </p>
    ),
  },
  {
    id: "evidence",
    title: "8. Retain audit-trail evidence",
    body: (
      <p>
        Keep at minimum: the human audit report, the per-PR CI scan history,
        the dated accessibility statement(s), records of accessibility
        complaints and how you responded. Manufacturers of covered products must keep
        technical documentation for five years; service providers keep their
        accessibility information for as long as the service runs.
      </p>
    ),
  },
  {
    id: "country",
    title: "9. Check the country-specific transposition",
    body: (
      <>
        <p>
          Each EU member state transposed the EAA into national law with its
          own enforcement authority, fining structure, and (sometimes) language
          requirements:
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-1 ps-6 text-sm">
          <li><Link href="/guides/eaa-germany" className="underline">Germany — BFSG</Link></li>
          <li><Link href="/guides/eaa-france" className="underline">France — RGAA</Link></li>
          <li><Link href="/guides/eaa-italy" className="underline">Italy — Legge Stanca</Link></li>
          <li><Link href="/guides/eaa-spain" className="underline">Spain — Ley 11/2023</Link></li>
          <li><Link href="/guides/eaa-ireland" className="underline">Ireland — S.I. 636/2023</Link></li>
          <li><Link href="/guides/eaa-netherlands" className="underline">Netherlands</Link></li>
          <li><Link href="/guides/eaa-belgium" className="underline">Belgium</Link></li>
          <li><Link href="/guides/eaa-austria" className="underline">Austria — BaFG</Link></li>
          <li><Link href="/guides/eaa-sweden" className="underline">Sweden</Link></li>
          <li><Link href="/guides/eaa-portugal" className="underline">Portugal</Link></li>
          <li><Link href="/guides/eaa-poland" className="underline">Poland</Link></li>
          <li><Link href="/guides/eaa-denmark" className="underline">Denmark</Link></li>
        </ul>
        <p className="mt-2">
          Full overview:{" "}
          <Link href="/guides/eaa-2025" className="underline">
            EAA 2025 — the directive, the obligations, the timeline
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: "annual",
    title: "10. Schedule the annual audit refresh",
    body: (
      <p>
        EAA conformance is a continuous obligation, not a one-time stamp.
        Budget for one human audit per year (or after any major redesign), and
        update the accessibility statement&apos;s methodology + date annually
        even if findings are minor. The CI evidence sits between audits.
      </p>
    ),
  },
];

export default function EAA2025ChecklistPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          EAA 2025 · 10-step checklist
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA 2025 compliance checklist
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          A practical 10-step checklist for engineering and product teams
          shipping consumer-facing products or services into the EU under the
          European Accessibility Act (Directive 2019/882). Not legal advice —
          written for the team that has to actually build and ship.
        </p>

        <div className="mt-8 rounded-lg border border-emerald-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Quick start</h2>
          <p className="mt-2 text-sm text-slate-700">
            If you only have 5 minutes today, scan your homepage now. The free
            scan covers steps 3 (baseline) at no cost. The emailed
            results give you a list of issues to start step 4 with.
          </p>
          <div className="mt-4">
            <FreeScanForm />
          </div>
        </div>

        <ol className="mt-10 space-y-6">
          {items.map((it) => (
            <li
              key={it.id}
              id={it.id}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <h2 className="text-lg font-bold text-slate-900">{it.title}</h2>
              <div className="mt-2 text-slate-700 [&_p]:leading-relaxed">{it.body}</div>
            </li>
          ))}
        </ol>

        <section className="mt-12 flex flex-wrap gap-3">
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
            href="/web-accessibility-audit"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
          >
            Audit guide
          </Link>
          <Link
            href="/vpat-template"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
          >
            VPAT template guide
          </Link>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          Updated: 26 April 2026. Not legal advice.{" "}
          <a className="underline" href="mailto:info@axlescan.com">
            info@axlescan.com
          </a>
        </footer>
      </article>
    </main>
  );
}
