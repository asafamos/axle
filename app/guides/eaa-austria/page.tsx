import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Austria — Barrierefreiheitsgesetz (BaFG) for developers",
  description:
    "Austria transposed the EAA via the Barrierefreiheitsgesetz (BaFG). Sozialministeriumservice enforces. Fines up to €80,000 (€50,000 for SMEs). A practical engineering guide for teams shipping to the Austrian market.",
  keywords: [
    "EAA Austria",
    "Barrierefreiheitsgesetz",
    "BaFG",
    "Sozialministeriumservice Barrierefreiheit",
    "österreichische Barrierefreiheit",
    "WCAG Österreich",
    "Barrierefreiheitserklärung",
    "axle",
  ],
  openGraph: {
    title: "EAA in Austria — Barrierefreiheitsgesetz (BaFG)",
    description:
      "What Austrian law requires, who it applies to, Sozialministeriumservice enforcement, and CI-first compliance.",
    type: "article",
    locale: "de_AT",
  },
  alternates: { canonical: "/guides/eaa-austria" },
};

export default function AustriaPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Österreich · EAA-Leitfaden
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Austria — Barrierefreiheitsgesetz (BaFG)
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Austria transposed the European Accessibility Act through the{" "}
          <strong>Barrierefreiheitsgesetz (BaFG)</strong>, published in the
          Bundesgesetzblatt and in force from <strong>28 June 2025</strong>. The
          enforcing authority is the <strong>Sozialministeriumservice (SMS)</strong>,
          which is the market surveillance authority and imposes the fines. Under §36
          BaFG, offering a non-compliant service can be fined{" "}
          <strong>up to €80,000</strong> (up to €50,000 for micro, small and
          medium-sized enterprises). The BaFG sits alongside the pre-existing{" "}
          <em>Bundes-Behindertengleichstellungsgesetz (BGStG)</em>, which enables
          private-law discrimination claims.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Inhalt
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Rechtsgrundlage — the legal stack</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties — BaFG + BGStG double exposure</a></li>
            <li><a className="hover:underline" href="#statement">Barrierefreiheitserklärung — the statement</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Rechtsgrundlage — the legal stack</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Web-Zugänglichkeitsgesetz (WZG)</strong> (2019) — transposition of Directive 2016/2102 for federal public-sector bodies. Uses EN 301 549 as the technical standard.</li>
            <li><strong>Barrierefreiheitsgesetz (BaFG)</strong> (BGBl. I Nr. 76/2023, in force 28 June 2025) — transposition of Directive 2019/882 (the EAA) to private-sector operators.</li>
            <li><strong>Bundes-Behindertengleichstellungsgesetz (BGStG)</strong> — pre-existing federal disability-equality framework, enables private civil claims for discrimination through inaccessible services. Still enforceable in parallel.</li>
            <li><strong>EN 301 549 v3.2.1</strong> — European ICT accessibility standard, embeds WCAG 2.1 Level AA. The BaFG does not name it.</li>
            <li><strong>Verwaltungsstrafgesetz (VStG)</strong> — general rules for administrative penal proceedings; the fine amounts are in §36 BaFG.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            The double-track exposure (BaFG administrative fines <em>plus</em> BGStG civil
            claims) means a single accessibility failure can generate both a SMS
            procedure and a private-action claim from an affected user.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in Austria:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce, online marketplaces, booking platforms (Booking.com type).</li>
            <li>Consumer-facing banking, payment, and financial services.</li>
            <li>E-books, e-readers, and associated software.</li>
            <li>Consumer-facing electronic communications (messaging, VoIP).</li>
            <li>ÖBB-style passenger-transport ticketing, real-time info, self-service terminals.</li>
            <li>Consumer hardware terminals (Bankomat ATMs, check-in machines) and their operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) EAA, transposed
            directly into BaFG: fewer than 10 employees <em>and</em> annual turnover /
            balance sheet of no more than €2M, providing services. Product manufacturers are
            not exempt regardless of size.
          </p>
          <p className="mt-3 text-slate-700">
            Non-Austrian operators serving Austrian consumers fall within SMS reach.
            German-language sites marketed to DACH users should treat Austrian
            compliance alongside BFSG (Germany).
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Technical requirements — EN 301 549
          </h2>
          <p className="mt-3 text-slate-700">
            The BaFG sets its own requirements (Annex 1) and names no standard. WCAG 2.1
            Level AA is a practical web target. Key technical expectations:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast, 3:1 large text.</li>
            <li>Operable — full keyboard navigability, no flashing above 3 Hz, visible focus indicator.</li>
            <li>Understandable — <code>&lt;html lang=&quot;de-AT&quot;&gt;</code>, predictable navigation, explicit form labels.</li>
            <li>Robust — correct name, role and value; ARIA consistent with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Austrian-specific patterns to get right: postal code validation (4
            digits), phone-number format (<code>+43</code>), address format (PLZ before
            city, not after), and the handling of <em>ß</em> vs <em>ss</em> (Austrian
            German uses <em>ß</em> like German German, unlike Swiss German).
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties — BaFG + BGStG double exposure
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Non-compliant products or services (§36(1) BaFG)</strong>: up to <strong>€80,000</strong>; up to €50,000 for micro, small and medium-sized enterprises.</li>
            <li><strong>Other duties (§36(2)–(3))</strong>: up to €40,000 or €16,000 depending on the breach (€25,000 or €10,000 for SMEs). The amount reflects the scope, the number of products, services and people affected, and repetition.</li>
            <li>The Sozialministeriumservice must inform the public about its work and decisions as market surveillance authority.</li>
            <li><strong>BGStG civil claims</strong> — a person discriminated against can claim financial loss and compensation for the personal harm, after a conciliation procedure (<em>Schlichtung</em>) at the Sozialministeriumservice. The Behindertenrat, Klagsverband and Behindertenanwalt can bring representative actions for a declaration (against large companies also to stop and remove the discrimination), not for damages.</li>
          </ul>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Barrierefreiheitserklärung — the statement
          </h2>
          <p className="mt-3 text-slate-700">
            Under §14(2) and Annex 3 BaFG, a service provider sets out in its terms and
            conditions or a similar document (often called a <em>Barrierefreiheitserklärung</em>):
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>A general description of the service in an accessible format.</li>
            <li>Descriptions and explanations needed to understand how the service works.</li>
            <li>How the service meets the relevant requirements of Annex 1 BaFG.</li>
            <li>Information showing that delivery and monitoring keep the service compliant.</li>
            <li>Available to the public in written and oral form, including in an accessible form.</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against homepage + 10 critical flows.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs on serious-severity regressions. Prevents drift between audits.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study). Commission an IAAP-certified auditor for the remainder.</li>
            <li><strong>Publish the Annex 3 information</strong> in your terms and conditions or a similar document, in an accessible form.</li>
            <li><strong>Retain evidence</strong> — keep CI scan history so you can answer the Sozialministeriumservice&apos;s requests for information.</li>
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
              href="/guides/eaa-germany"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              BFSG (Germany) →
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> written for engineering teams. Not legal
            advice. For exposure specific to BaFG or BGStG, consult an Austrian
            Rechtsanwalt. Penalty figures cited reflect statutory maxima under
            §36 BaFG.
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
