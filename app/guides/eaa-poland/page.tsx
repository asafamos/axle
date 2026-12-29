import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Poland — Ustawa o dostępności for developers",
  description:
    "Poland transposed the EAA via the Ustawa o zapewnianiu spełniania wymagań dostępności. PFRON and sector market surveillance authorities enforce. A practical engineering guide for teams shipping to the Polish market.",
  keywords: [
    "EAA Poland",
    "Ustawa dostępność",
    "dostępność cyfrowa",
    "PFRON dostępność",
    "WCAG Polska",
    "deklaracja dostępności",
    "axle",
  ],
  openGraph: {
    title: "EAA in Poland — Ustawa o dostępności",
    description:
      "What Polish law requires, who it applies to, PFRON and sector-authority supervision, CI-first compliance.",
    type: "article",
    locale: "pl_PL",
  },
  alternates: { canonical: "/guides/eaa-poland" },
};

export default function PolandPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Polska · przewodnik EAA
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Poland — Ustawa o dostępności
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Poland transposed the European Accessibility Act through the{" "}
          <strong>Ustawa z dnia 26 kwietnia 2024 r. o zapewnianiu spełniania
          wymagań dostępności niektórych produktów i usług przez podmioty
          gospodarcze</strong> (Dz.U. 2024 poz. 731), effective{" "}
          <strong>28 June 2025</strong>. The President of the <strong>PFRON</strong>{" "}
          Management Board monitors the market surveillance system. Sector authorities
          include the minister for digital affairs (e-commerce), the{" "}
          <strong>Rzecznik Finansowy</strong> (retail banking) and <strong>UKE</strong>{" "}
          (telecoms and e-books). Fines reach up to{" "}
          <strong>ten times the average monthly wage</strong>, capped at 10% of the
          previous year&apos;s turnover.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Spis treści
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Podstawa prawna</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties and enforcement</a></li>
            <li><a className="hover:underline" href="#statement">Service accessibility information</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Podstawa prawna</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Ustawa o dostępności cyfrowej (2019)</strong> — transposition of Directive 2016/2102 for public-sector bodies. Ministerstwo Cyfryzacji maintains the monitoring system.</li>
            <li><strong>Ustawa o zapewnianiu spełniania wymagań dostępności (2024)</strong> — transposition of the EAA (Directive 2019/882) to private-sector operators. Effective 28 June 2025.</li>
            <li><strong>EN 301 549 v3.2.1</strong> — European ICT accessibility standard built on WCAG 2.1; cited in the Official Journal for the public-sector directive (2016/2102), not for the EAA as of December 2026.</li>
          </ul>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in Poland:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce (Allegro, Empik, Zalando PL), marketplaces, booking platforms.</li>
            <li>Consumer-facing banking and financial services (mBank, PKO BP, Revolut PL).</li>
            <li>E-books, e-readers, and associated software (Legimi, Empik Go).</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, 112 emergency calls).</li>
            <li>Rail, air, bus/coach and water passenger transport (e.g. PKP Intercity): websites, apps, e-tickets and travel information. Urban and regional transport is excluded apart from interactive information terminals.</li>
            <li>Payment terminals, ATMs, ticket and check-in machines, interactive information terminals, consumer computers and operating systems, and e-readers.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) EAA: fewer than
            10 employees <em>and</em> annual turnover / balance sheet under €2M,
            providing services. Product manufacturers are not exempt regardless of
            size.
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
            <li>Understandable — <code>&lt;html lang=&quot;pl&quot;&gt;</code>, predictable navigation, explicit form labels in Polish (PESEL validation, NIP format, postal code <em>NN-NNN</em> pattern).</li>
            <li>Robust — valid HTML, ARIA consistent with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Polish-specific UX patterns to get right: PESEL (11-digit national ID)
            validation with checksum, NIP (tax ID) with checksum, diacritics handling
            (ą, ć, ę, ł, ń, ó, ś, ź, ż) in names and addresses, and BLIK payment UX
            (check that the code step works with a screen reader). Test with NVDA
            and JAWS.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties and enforcement
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Fines under Art. 73: up to ten times the average monthly wage in the national economy for the previous year, and no more than 10% of the previous year&apos;s turnover.</li>
            <li>The authority can demand remedial action, ban a service for up to 180 days, and by decision order compliance or prohibit the service.</li>
            <li>Consumers can complain to the business, which has 30 days to reply (60 in complex cases) or the complaint is treated as accepted. Anyone can also notify the President of PFRON.</li>
          </ul>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Service accessibility information
          </h2>
          <p className="mt-3 text-slate-700">
            The 2024 Act does not require a <em>deklaracja dostępności</em>. A service
            provider must publish, in its terms of service or an equivalent document
            and in an accessible way, information about the service, how to use it and
            how it meets the accessibility requirements (Art. 32), plus the information
            in Art. 33. Keep it while the service is offered, and notify the competent
            authority without delay if the service does not comply.
          </p>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against the Polish-locale homepage and 10 critical flows.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs on serious-severity regressions.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study). Commission an IAAP-certified auditor. Polish auditors (Fundacja Widzialni, Utilitia) are established references.</li>
            <li><strong>Publish the Art. 32 service information</strong> in your terms of service and set up a complaint channel.</li>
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
            <strong>Disclaimer:</strong> written for engineering teams. Not legal
            advice. For exposure specific to the Ustawa o zapewnianiu spełniania
            wymagań dostępności, consult a Polish radca prawny. Penalty figures
            reflect Art. 73 of that Act.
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
