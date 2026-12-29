import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Ireland — EAA SI 636/2023 compliance for developers",
  description:
    "Ireland transposed the EAA via S.I. No. 636/2023. Sector regulators enforce it. On indictment: fines up to €60,000 and up to 18 months' imprisonment, and company officers can be liable. A practical engineering guide for teams shipping to the Irish market.",
  keywords: [
    "EAA Ireland",
    "S.I. 636/2023",
    "National Disability Authority accessibility",
    "Irish accessibility law",
    "WCAG 2.1 Ireland",
    "axle",
  ],
  openGraph: {
    title: "EAA in Ireland — a practical compliance guide",
    description:
      "What Irish law requires, who it applies to, penalty structure, and how to build accessibility into your CI pipeline.",
    type: "article",
    locale: "en_IE",
  },
  alternates: { canonical: "/guides/eaa-ireland" },
};

export default function IrelandPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Ireland · EAA compliance guide
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Ireland — S.I. 636/2023 for developers
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Ireland transposed the European Accessibility Act through{" "}
          <strong>S.I. No. 636 of 2023</strong> (European Union (Accessibility
          Requirements of Products and Services) Regulations 2023). In force since{" "}
          <strong>28 June 2025</strong>. The Competition and Consumer Protection Commission
          (CCPC) is the market surveillance authority for products; sector compliance
          authorities check services, including the CCPC for e-commerce and e-books. The{" "}
          <strong>National Disability Authority (NDA)</strong> advises those authorities.
          Penalties on indictment reach <strong>€60,000</strong> and/or 18 months&apos;
          imprisonment, and company officers can be personally liable.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Legal framework</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties and director liability</a></li>
            <li><a className="hover:underline" href="#statement">Accessibility information requirements</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Legal framework</h2>
          <p className="mt-3 text-slate-700">
            The Irish legal stack consists of:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>S.I. 358/2020</strong> — earlier transposition of Directive (EU) 2016/2102 for public-sector bodies.</li>
            <li><strong>S.I. 636/2023</strong> — transposition of the EAA (Directive 2019/882) to private-sector operators.</li>
            <li><strong>EN 301 549</strong> — technical reference that includes WCAG 2.1 Level AA for web content; S.I. 636/2023 does not name it.</li>
            <li><strong>National Disability Authority Act 1999</strong> and <strong>Disability Act 2005</strong> — set out the NDA&apos;s functions.</li>
          </ul>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in Ireland:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce, marketplaces, booking services.</li>
            <li>Consumer-facing banking and financial services.</li>
            <li>E-books, e-readers, and related software.</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, emergency calls).</li>
            <li>Passenger transport ticketing and real-time information.</li>
            <li>Consumer hardware and operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) of the EAA: fewer
            than 10 employees <em>and</em> annual turnover / balance sheet under €2M
            providing services. Product manufacturers are not exempt regardless of size.
          </p>
          <p className="mt-3 text-slate-700">
            Any operator — Irish or non-Irish — offering covered services to Irish
            consumers falls within the scope.
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Technical requirements — EN 301 549
          </h2>
          <p className="mt-3 text-slate-700">
            S.I. 636/2023 does not name a technical standard. EN 301 549 v3.2.1, which includes
            WCAG 2.1 AA, is the usual reference. The key conformance targets for web content:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast.</li>
            <li>Operable — keyboard-only operation, no flashing above 3 Hz, focus-visible.</li>
            <li>Understandable — <code>&lt;html lang=&quot;en-IE&quot;&gt;</code> (or the relevant language), predictable navigation, explicit form labels and error messages.</li>
            <li>Robust — valid HTML, ARIA consistent with DOM semantics.</li>
          </ul>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties and director liability
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Summary conviction: fine up to <strong>€5,000</strong> and/or up to 6 months imprisonment.</li>
            <li>Conviction on indictment: fine up to <strong>€60,000</strong> and/or up to 18 months imprisonment.</li>
            <li>
              <strong>Director personal liability</strong> (Regulation 33): where a body
              corporate&apos;s offence is committed with the consent, connivance or approval of, or
              is attributable to wilful neglect by, a director, manager, secretary or other
              officer, that person also commits an offence. Regulation 34 provides a due
              diligence defence.
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            Complaints about services go to the relevant compliance authority (Regulation 41).
            A consumer can also apply to the Circuit Court for a compliance order, and an
            organisation with a legitimate interest may, with the consumer&apos;s approval, act
            on their behalf or in support (Regulation 30).
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Accessibility information requirements
          </h2>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>Include, in the general terms and conditions or an equivalent document, information on how the service meets the accessibility requirements (Schedule 3).</li>
            <li>Where applicable, give a general description of the service in accessible formats, explanations of how it operates, and how the Schedule 1 requirements are met.</li>
            <li>Make the information available to the public in writing and in oral format, accessibly, and keep it for as long as the service operates (Regulation 14(2)).</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against home + critical paths.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI pipeline</strong> — fail PRs on severity-serious regressions to keep the site clean between audits.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study); for the rest engage a certified auditor (IAAP CPACC or similar).</li>
            <li><strong>Publish the accessibility information</strong> required by Schedule 3.</li>
            <li><strong>Retain evidence</strong> — keep CI scan history to show what was found and fixed.</li>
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
              href="/guides/eaa-2025"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              ← EU-wide EAA overview
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> written for engineering teams. Not legal advice.
            For exposure specific to S.I. 636/2023, consult a solicitor admitted in
            Ireland. Penalty figures cited are statutory maxima.
          </p>
          <p className="mt-3">
            Updated: 7 December 2026. Factual corrections:{" "}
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
