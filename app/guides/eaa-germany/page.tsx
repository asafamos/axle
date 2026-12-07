import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BFSG compliance for developers — EAA in Germany, what's required, penalties",
  description:
    "Germany's Barrierefreiheitsstärkungsgesetz (BFSG) transposes the EAA. Enforced 28 June 2025. Fines up to €100,000 per violation. Practical engineering guide for teams shipping to the DACH market.",
  keywords: [
    "BFSG",
    "Barrierefreiheitsstärkungsgesetz",
    "EAA Germany",
    "EU accessibility act Germany",
    "German accessibility law",
    "BITV 2.0",
    "WCAG 2.1 Germany",
    "axle",
  ],
  openGraph: {
    title: "BFSG (Germany) compliance for developers — a practical guide",
    description:
      "What German law requires, who it applies to, penalty structure, and how to build accessibility into your CI pipeline before an audit arrives.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/guides/eaa-germany" },
};

export default function GermanyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Germany · BFSG compliance guide
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          BFSG compliance for developers (Germany)
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Germany transposed the European Accessibility Act through the{" "}
          <strong>Barrierefreiheitsstärkungsgesetz</strong> (BFSG — literally
          &quot;accessibility strengthening act&quot;). It became enforceable on{" "}
          <strong>28 June 2025</strong>. Fines reach up to €100,000, and the authority
          can order a non-compliant service to stop. If you offer a covered product or
          service to consumers in Germany, it applies even if your company is based
          elsewhere (microenterprises providing services are exempt).
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">What the BFSG is</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">What it requires technically (BFSGV / EN 301 549)</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties and enforcement</a></li>
            <li><a className="hover:underline" href="#monitoring">Monitoring body and reporting</a></li>
            <li><a className="hover:underline" href="#statement">German accessibility statement — what&apos;s required</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first approach</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">What the BFSG is</h2>
          <p className="mt-3 text-slate-700">
            The Barrierefreiheitsstärkungsgesetz is dated 16 July 2021 and entered
            into force on 28 June 2025. It is the German implementation of Directive
            (EU) 2019/882 (the European Accessibility Act). The detailed requirements are in the
            implementing ordinance, the <strong>BFSGV</strong>. It names neither BITV 2.0
            nor a web standard; <strong>EN 301 549</strong> v3.2.1, which includes WCAG
            2.1 Level AA, is a practical standard to test against.
          </p>
          <p className="mt-3 text-slate-700">
            BITV 2.0 covers public-sector IT. The BFSG places its own obligations on{" "}
            <strong>private-sector operators</strong> that serve consumers. That is the
            major shift.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services providing to German consumers include:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce (§1 BFSG) — online stores, marketplaces, booking services.</li>
            <li>Consumer-facing banking and financial services.</li>
            <li>E-book services and e-readers.</li>
            <li>Electronic communications services (messaging, telephony, emergency communication).</li>
            <li>Transportation ticketing and scheduling services.</li>
            <li>Consumer-facing computer hardware, operating systems, and terminal devices.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption (§3 BFSG):</strong> companies with fewer
            than 10 employees and annual turnover / balance sheet total of at most €2 million
            that provide services are exempt from service obligations. <em>Product</em>{" "}
            manufacturers do not get this exemption.
          </p>
          <p className="mt-3 text-slate-700">
            <strong>Non-German companies are in scope</strong> if they make services
            available to consumers in Germany and the service is one the BFSG covers. A
            U.S. or Israeli online shop selling to German consumers is in scope unless it is a microenterprise.
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            What it requires technically
          </h2>
          <p className="mt-3 text-slate-700">
            The BFSGV sets the requirements in general terms. Testing against EN 301 549
            v3.2.1 (WCAG 2.1 Level AA for the web) means in practice:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Perceivable</strong>: text alternatives for non-text content, captions for pre-recorded audio-visual, sufficient colour contrast (4.5:1 for body text).</li>
            <li><strong>Operable</strong>: all functionality keyboard-reachable, time limits that users can turn off, adjust or extend (with WCAG&apos;s exceptions), no content that flashes more than three times per second.</li>
            <li><strong>Understandable</strong>: page language declared (<code>&lt;html lang=&quot;de&quot;&gt;</code>), consistent navigation, clear form error messages.</li>
            <li><strong>Robust</strong>: compatible with assistive technology, ARIA semantics that match the DOM.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            EN 301 549 also covers mobile applications and authoring tools, not just
            websites — important if you ship a native iOS / Android app alongside your
            web product.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties and enforcement
          </h2>
          <p className="mt-3 text-slate-700">
            §37 BFSG (<em>Bußgeldvorschriften</em>) sets out fines for administrative
            offences. Key figures:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Up to <strong>€100,000</strong> for offering a service that does not meet the requirements, or without publishing the required accessibility information (§14(1)).</li>
            <li>Up to <strong>€10,000</strong> for lesser failures, such as not notifying the authority of a non-conformity or not answering its justified requests for information.</li>
            <li>The regulator can issue a <strong>service-prohibition order</strong> — taking your service offline — for persistent non-compliance.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Consumers can ask the market surveillance authority to open proceedings
            (§32 BFSG), as can recognised disability associations and qualified
            consumer bodies. §33 gives them remedies in the administrative courts.
          </p>
        </section>

        <section id="monitoring" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Monitoring body and reporting
          </h2>
          <p className="mt-3 text-slate-700">
            Market surveillance for all federal states sits with one joint body, the{" "}
            <strong>Marktüberwachungsstelle der Länder für die Barrierefreiheit von
            Produkten und Dienstleistungen (MLBF AöR)</strong> in Magdeburg, competent
            since 26 September 2025. The{" "}
            <strong>Bundesfachstelle für Barrierefreiheit</strong>, established at the
            Deutsche Rentenversicherung Knappschaft-Bahn-See, advises businesses on
            request.
          </p>
          <p className="mt-3 text-slate-700">
            Under §14(1) and Annex 3 BFSG, a service provider must publish{" "}
            <strong>accessibility information</strong> (often called an{" "}
            <em>Erklärung zur Barrierefreiheit</em>) in its terms and conditions or in
            another clearly perceivable way, in an accessible form.
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            German accessibility statement — what&apos;s required
          </h2>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>A general description of the service in an accessible format.</li>
            <li>Descriptions and explanations needed to understand how the service works.</li>
            <li>How the service meets the relevant BFSGV accessibility requirements.</li>
            <li>The competent market surveillance authority.</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — a CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li>
              <strong>Baseline scan.</strong> Run axe-core 4.11 against your main
              entry points (landing, checkout, account).
            </li>
            <li>
              <strong>Fix at the source.</strong> Edit templates, not runtime
              overlays: a widget does not by itself make a site meet the standard.
            </li>
            <li>
              <strong>Put accessibility in CI.</strong> Every pull request should
              fail when severity-serious violations appear. This is what keeps the
              site compliant between audits.
            </li>
            <li>
              <strong>Commission one human audit per year.</strong> axe-core
              catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study); cognitive load, screen-reader flow, and
              video captioning need human review.
            </li>
            <li>
              <strong>Publish the Erklärung zur Barrierefreiheit.</strong> Include
              the competent market surveillance authority (MLBF).
            </li>
            <li>
              <strong>Retain evidence.</strong> Save scan reports and PR review
              trails so you can answer the authority&apos;s requests for information.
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
              href="/guides/eaa-2025"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              ← EU-wide EAA overview
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> This guide is written for engineering teams.
            It is <em>not</em> legal advice. For specific exposure under BFSG, consult
            an attorney admitted in Germany. Penalty figures cited are statutory
            maximums — actual fines depend on case specifics, severity, and intent.
          </p>
          <p className="mt-3">
            Updated: 7 December 2026. Revised when statutes or enforcement guidance
            change. Factual corrections welcome:{" "}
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
