import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Denmark — Tilgængelighedsloven for developers",
  description:
    "Denmark transposed the EAA via the Lov om tilgængelighedskrav for produkter og tjenester. Erhvervsstyrelsen supervises most covered products and services, including e-commerce and banking. A practical engineering guide for the Danish market.",
  keywords: [
    "EAA Denmark",
    "Lov om tilgængelighed",
    "Erhvervsstyrelsen",
    "dansk tilgængelighed",
    "WCAG Danmark",
    "tilgængelighedserklæring",
    "axle",
  ],
  openGraph: {
    title: "EAA in Denmark — Tilgængelighedsloven",
    description:
      "What Danish law requires, who it applies to, Erhvervsstyrelsen supervision, CI-first compliance.",
    type: "article",
    locale: "da_DK",
  },
  alternates: { canonical: "/guides/eaa-denmark" },
};

export default function DenmarkPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Danmark · EAA-vejledning
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Denmark — Tilgængelighedsloven
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Denmark transposed the European Accessibility Act through the{" "}
          <strong>Lov om tilgængelighedskrav for produkter og tjenester</strong>{" "}
          (Act no. 801 of 7 June 2022), applicable from <strong>28 June 2025</strong>.{" "}
          <strong>Erhvervsstyrelsen</strong> (Danish Business Authority) supervises
          most covered products and services, including e-commerce and banking.
          Digitaliseringsstyrelsen supervises electronic communications services, and
          Trafikstyrelsen and Søfartsstyrelsen cover passenger transport. Violations
          are punishable by fines (<em>bøder</em>); the Act sets no amount or ceiling,
          and the courts decide.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Indhold
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Retsgrundlag — legal framework</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties and enforcement</a></li>
            <li><a className="hover:underline" href="#statement">Service accessibility information</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Retsgrundlag — legal framework
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Lov om tilgængelighed af offentlige organers websteder og mobilapplikationer</strong> (2018) — transposition of Directive 2016/2102 for public-sector bodies.</li>
            <li><strong>Lov om tilgængelighedskrav for produkter og tjenester</strong> (2022, applicable from 28 June 2025) — transposition of the EAA (Directive 2019/882).</li>
            <li><strong>EN 301 549 v3.2.1</strong> — European ICT accessibility standard built on WCAG 2.1; cited in the Official Journal for the public-sector directive (2016/2102), not for the EAA as of December 2026.</li>
          </ul>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in Denmark:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce, marketplaces (Zalando DK, Coolshop), booking platforms.</li>
            <li>Consumer-facing banking and financial services (Danske Bank, Nykredit, MobilePay).</li>
            <li>E-books, e-readers, and associated software (Saxo.com, Mofibo).</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, 112 emergency calls).</li>
            <li>Passenger transport (e.g. DSB): websites, apps, tickets, travel information and self-service terminals; for urban and regional transport (e.g. Movia) only the terminals.</li>
            <li>Consumer hardware terminals (payment terminals, ATMs, ticket and check-in machines) and their operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) EAA: fewer
            than 10 employees <em>and</em> annual turnover / balance sheet under
            €2M, providing services. Product manufacturers are not exempt regardless
            of size.
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Technical requirements — EN 301 549
          </h2>
          <p className="mt-3 text-slate-700">
            No harmonised standard has been cited for the EAA yet (as of December 2026).
            EN 301 549 v3.2.1 (WCAG 2.1 Level AA for web content) is the practical
            benchmark; v4.1.1 (WCAG 2.2) was published in September 2026 and awaits
            citation. Key expectations:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast, 3:1 large text.</li>
            <li>Operable — full keyboard navigability, no flashing above 3 Hz, visible focus indicator.</li>
            <li>Understandable — <code>&lt;html lang=&quot;da&quot;&gt;</code>, predictable navigation, explicit form labels in Danish (CPR-nummer format DDMMYY-XXXX, postal-code format NNNN, Danish address structure).</li>
            <li>Robust — valid HTML, ARIA consistent with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Danish-specific UX patterns to get right: MitID login flows (successor to
            NemID), CPR-nummer input, handling of å/æ/ø in names. Note that Danish
            and Swedish/Norwegian diverge in phonology; declare <code>lang</code>{" "}
            correctly or screen-reader pronunciation breaks.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties and enforcement
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Fines under § 57, with no fixed amount: relevant factors include the scale and nature of the breach, the number of products, services and people affected, intended gain and company size.</li>
            <li>Erhvervsstyrelsen also supervises banking services and ATMs on behalf of Finanstilsynet.</li>
            <li>The authority can order shortcomings fixed by a deadline and, failing that, order sales or provision to stop. Ignoring its decisions is itself punishable by fine.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Erhvervsstyrelsen described its approach in June 2026 as pragmatic and
            dialogue-based, focused on guidance and orders; deliberate or repeated
            violations can lead to a police report and a fine. It supervises online
            services proactively and reactively, using manual user tests and testing
            tools.
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Service accessibility information
          </h2>
          <p className="mt-3 text-slate-700">
            The Act does not require a separate accessibility statement. A service
            provider must publish information on the service, including how it meets
            the requirements, in writing and orally, in accessible formats, and keep
            it up to date for as long as the service is offered.
          </p>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against the Danish-locale homepage and 10 critical flows.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs on serious-severity regressions.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study). Commission an IAAP-certified auditor. Sensus is a Danish accessibility consultancy.</li>
            <li><strong>Publish the required service information</strong> and keep it current.</li>
            <li><strong>Retain evidence</strong> — keep per-PR axe-core scan history alongside your accessibility assessment.</li>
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
              href="/guides/eaa-sweden"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Tillgänglighetslagen (Sweden) →
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> written for engineering teams. Not legal
            advice. For exposure specific to Lov om tilgængelighedskrav, consult a
            Danish advokat.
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
