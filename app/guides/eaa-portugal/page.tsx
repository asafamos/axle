import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Portugal — Decreto-Lei 82/2022 for developers",
  description:
    "Portugal transposed the EAA via Decreto-Lei n.º 82/2022. Supervision is split by sector, including ANACOM, Banco de Portugal and ASAE. A practical engineering guide for teams shipping to the Portuguese market.",
  keywords: [
    "EAA Portugal",
    "Decreto-Lei 82/2022",
    "AMA acessibilidade",
    "acessibilidade portuguesa",
    "WCAG Portugal",
    "declaração de acessibilidade",
    "axle",
  ],
  openGraph: {
    title: "EAA in Portugal — Decreto-Lei 82/2022",
    description:
      "What Portuguese law requires, who it applies to, sector-regulator enforcement, and CI-first compliance.",
    type: "article",
    locale: "pt_PT",
  },
  alternates: { canonical: "/guides/eaa-portugal" },
};

export default function PortugalPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Portugal · guia de conformidade EAA
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Portugal — Decreto-Lei 82/2022
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Portugal transposed the European Accessibility Act through{" "}
          <strong>Decreto-Lei n.º 82/2022, de 6 de dezembro</strong>, which covers products and
          services and applies from <strong>28 de junho de 2025</strong>. Supervision is split
          by sector: <strong>ANACOM</strong> for electronic communications and e-commerce,{" "}
          <strong>Banco de Portugal</strong> and <strong>CMVM</strong> for consumer banking and
          investment services, and <strong>ASAE</strong> for many in-scope products. The{" "}
          <strong>Instituto Nacional para a Reabilitação (INR)</strong> monitors application of
          the law. For companies, fines for a <em>contraordenação muito grave</em> run from
          €24,000 to <strong>€44,891.81</strong>.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Índice
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Enquadramento legal</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Contraordenações — penalty structure</a></li>
            <li><a className="hover:underline" href="#statement">Accessibility information</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Enquadramento legal</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Decreto-Lei n.º 83/2018</strong> — transposition of Directive 2016/2102 for public-sector bodies. ARTE (formerly AMA) runs oversight via <a className="underline" href="https://acessibilidade.gov.pt" target="_blank" rel="noopener">acessibilidade.gov.pt</a>.</li>
            <li><strong>Decreto-Lei n.º 82/2022</strong> — transposition of the EAA for products and services.</li>
            <li><strong>EN 301 549 v3.2.1</strong> — technical reference that includes WCAG 2.1 Level AA; not yet cited as a harmonised standard under the EAA (December 2026).</li>
            <li><strong>Decreto-Lei n.º 433/82</strong> (general regime of contraordenações) — sets the maximum for the most serious accessibility offences.</li>
          </ul>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in Portugal:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce, marketplaces, booking platforms.</li>
            <li>Consumer-facing banking, payment services, and financial products.</li>
            <li>E-books, e-readers, and associated software.</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, 112).</li>
            <li>Air, bus, rail and waterborne passenger transport: websites, apps, e-tickets and travel information (for urban, suburban and regional transport, only self-service terminals).</li>
            <li>Consumer hardware terminals (Multibanco ATMs, check-in machines) and their operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) EAA as
            transposed: fewer than 10 employees <em>and</em> annual turnover / balance
            sheet under €2M, providing services. Product manufacturers are not
            exempt regardless of size.
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Technical requirements — EN 301 549
          </h2>
          <p className="mt-3 text-slate-700">
            EN 301 549 v3.2.1 is the usual technical reference (not yet cited as a harmonised
            standard under the EAA, as of December 2026). It includes WCAG 2.1 Level AA for web
            content. Key expectations:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast, 3:1 large text.</li>
            <li>Operable — full keyboard navigability, no flashing above 3 Hz, visible focus indicator.</li>
            <li>Understandable — <code>&lt;html lang=&quot;pt-PT&quot;&gt;</code>, predictable navigation, explicit form labels.</li>
            <li>Robust — valid HTML, ARIA consistent with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <em>AccessMonitor</em>, a free validator from ARTE (formerly AMA) and the University
            of Lisbon&apos;s Faculty of Sciences, can be used as a second check alongside
            axe-core.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Contraordenações — penalty structure
          </h2>
          <p className="mt-3 text-slate-700">
            Decreto-Lei n.º 82/2022 (art. 29) has two classes of offence,{" "}
            <em>grave</em> and <em>muito grave</em>:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Contraordenação grave</strong>: €650–€1,500 for natural persons, €12,000–€24,000 for legal persons.</li>
            <li><strong>Contraordenação muito grave</strong> (including services that do not meet the accessibility requirements): €2,000–€3,740.98 for natural persons, €24,000–<strong>€44,891.81</strong> for legal persons.</li>
            <li>Attempt and negligence are punishable, with the limits halved.</li>
            <li>Ancillary sanctions: temporary prohibition of activity, suspension of authorisations, publication of the sanction decision.</li>
          </ul>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Accessibility information
          </h2>
          <p className="mt-3 text-slate-700">
            What art. 13 and Annex II require from service providers:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>Information explaining how the service meets the applicable accessibility requirements.</li>
            <li>Made available to the public in writing and orally, in a form accessible to persons with disabilities.</li>
            <li>Kept for as long as the service is available.</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against the Portuguese-locale homepage and 10 critical flows.</li>
            <li><strong>Complementary AccessMonitor check</strong> — ARTE&apos;s validator gives a second reading on published URLs.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs on serious-severity regressions.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study). Commission an IAAP-certified auditor.</li>
            <li><strong>Publish the accessibility information</strong> required by art. 13 of Decreto-Lei n.º 82/2022.</li>
            <li><strong>Retain evidence</strong> — keep per-PR axe-core scan history to track what was found and fixed.</li>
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
              href="/guides/eaa-spain"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Ley 11/2023 (Spain) →
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> written for engineering teams. Not legal
            advice. For exposure specific to Decreto-Lei 82/2022,
            consult a Portuguese advogado. Penalty figures reflect Decreto-Lei 82/2022
            and the maxima in Decreto-Lei 433/82.
          </p>
          <p className="mt-3">
            Updated: 19 December 2026. Factual corrections:{" "}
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
