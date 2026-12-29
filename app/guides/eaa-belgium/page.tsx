import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Belgium — Law of 5 November 2023 (e-commerce and banking)",
  description:
    "For e-commerce and consumer banking, Belgium transposed the EAA via the Law of 5 November 2023, supervised by the SPF Économie / FOD Economie Economic Inspection. A practical engineering guide for teams shipping to the Belgian market.",
  keywords: [
    "EAA Belgium",
    "Loi 5 novembre 2023 accessibilité",
    "Wet toegankelijkheid België",
    "FOD Economie toegankelijkheid",
    "SPF Économie accessibilité",
    "BOSA accessibility",
    "WCAG Belgium",
    "axle",
  ],
  openGraph: {
    title: "EAA in Belgium — a practical compliance guide",
    description:
      "How Belgium transposed the EAA, who supervises it, and how to build accessibility into your CI pipeline.",
    type: "article",
    locale: "fr_BE",
  },
  alternates: { canonical: "/guides/eaa-belgium" },
};

export default function BelgiumPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Belgique · België · EAA compliance guide
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Belgium — the 5 November 2023 law for developers
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Belgium transposed the European Accessibility Act through several instruments.
          For e-commerce and consumer banking it is the{" "}
          <strong>Law of 5 November 2023</strong> amending the Code de droit
          économique / Wetboek van economisch recht, in force since{" "}
          <strong>28 June 2025</strong>. The <strong>SPF Économie / FOD Economie</strong>{" "}
          Economic Inspection (Inspection économique / Economische Inspectie)
          supervises these two services; electronic communications have a separate law.
          Fines reach <strong>€80,000 or 4% of annual turnover</strong>, and{" "}
          <strong>€200,000 or 6%</strong> for bad-faith infringements, whichever figure
          is higher.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents · Sommaire · Inhoud
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Legal framework</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties and enforcement</a></li>
            <li><a className="hover:underline" href="#statement">Service accessibility information</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Legal framework
          </h2>
          <p className="mt-3 text-slate-700">
            Public and private sectors are covered by different laws:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Public sector — Loi / Wet 19 juillet / 19 juli 2018</strong>: transposed Directive 2016/2102. BOSA (<em>Service public fédéral Stratégie et Appui</em> / <em>Federale Overheidsdienst Beleid en Ondersteuning</em>) is the designated monitoring body (Royal Decree of 5 September 2019).</li>
            <li><strong>E-commerce and consumer banking — Loi / Wet 5 novembre / 5 november 2023</strong>: partially transposes Directive 2019/882 (the EAA). Effective 28 June 2025. Electronic communications (Law of 20 July 2023) and products (Royal Decree of 1 October 2023) are covered separately.</li>
            <li><strong>EN 301 549 v3.2.1</strong> — European ICT accessibility standard built on WCAG 2.1; cited in the Official Journal for the public-sector directive (2016/2102), not for the EAA as of December 2026.</li>
            <li><strong>Code de droit économique / Wetboek van economisch recht</strong> — the SPF/FOD&apos;s general fining and criminal-sanction toolkit.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Transposition is not purely federal: regions and communities also had to amend
            their own decrees to apply the directive.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services offered to consumers in Belgium:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce, online marketplaces, booking platforms.</li>
            <li>Consumer-facing banking and financial services.</li>
            <li>E-books, e-readers, and associated software.</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, 112 emergency calls).</li>
            <li>Passenger transport ticketing, real-time info, NMBS/SNCB self-service terminals.</li>
            <li>Consumer hardware terminals and their operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprises</strong> (fewer than 10 employees <em>and</em> annual
            turnover or balance sheet of at most €2M): for e-commerce and consumer
            banking, Belgian law excludes them until <strong>28 June 2030</strong>.
            Do not assume a permanent exemption, or any exemption for products.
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
            citation. Key technical expectations:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast, 3:1 large text.</li>
            <li>Operable — full keyboard navigation, no flashing above 3 Hz, visible focus indicator.</li>
            <li>Understandable — <code>&lt;html lang=&quot;fr-BE&quot;&gt;</code>, <code>&quot;nl-BE&quot;</code>, or <code>&quot;de-BE&quot;</code> as appropriate; predictable navigation; explicit form labels and error messages.</li>
            <li>Robust — valid HTML, ARIA consistent with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Multi-language sites must declare the correct language per page / per
            content block (<code>lang</code> attributes on mixed-language fragments).
            Screen readers rely on this to switch pronunciation profiles.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Penalties and enforcement</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Breaching the service obligations carries a level 2 sanction: €208 to <strong>€80,000</strong>, or up to 4% of annual turnover if higher. Administrative fines use the same ranges as criminal fines.</li>
            <li>Bad-faith infringements are level 3: up to <strong>€200,000</strong>, or 6% of annual turnover if higher.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Anyone can file an accessibility complaint free of charge, and a person with a
            disability can mandate a qualifying non-profit organisation to do so.
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Service accessibility information
          </h2>
          <p className="mt-3 text-slate-700">
            Service providers must prepare information on how the service meets the
            accessibility requirements, make it available to the public in written and
            oral form, including in accessible formats, and keep it for as long as the
            service is offered. A provider whose service does not comply must
            immediately inform the authority.
          </p>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against the homepage and 10 critical consumer flows, per language variant. Cross-language issues surface best with per-locale scan passes.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs that add serious-severity regressions; prevents drift between audits.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study); commission an IAAP-certified auditor to cover the rest. AnySurfer (called BlindSurfer until 2006) is a Belgian reference.</li>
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
            For exposure specific to the Law of 5 November 2023,
            consult a Belgian avocat / advocaat. Penalty ceilings cited reflect
            statutory maxima under the Code de droit économique / Wetboek van
            economisch recht.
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
