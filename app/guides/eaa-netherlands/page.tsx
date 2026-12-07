import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in the Netherlands — Implementatiewet toegankelijkheid for developers",
  description:
    "The Netherlands transposed the EAA via the Implementatiewet toegankelijkheidsvoorschriften producten en diensten. ACM supervises e-commerce, with fines up to €900,000 or 1% of turnover per breach. A practical engineering guide for teams shipping to the Dutch market.",
  keywords: [
    "EAA Netherlands",
    "Implementatiewet toegankelijkheid",
    "Nederlandse toegankelijkheid",
    "ACM accessibility",
    "WCAG 2.1 Nederland",
    "toegankelijkheidsverklaring",
    "axle",
  ],
  openGraph: {
    title: "EAA in the Netherlands — Implementatiewet toegankelijkheid",
    description:
      "What the Dutch law requires, who it applies to, ACM enforcement structure, and how to build accessibility into your CI pipeline.",
    type: "article",
    locale: "nl_NL",
  },
  alternates: { canonical: "/guides/eaa-netherlands" },
};

export default function NetherlandsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Nederland · EAA-nalevingsgids
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in the Netherlands — Implementatiewet toegankelijkheid
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          The Netherlands transposed the European Accessibility Act through the{" "}
          <strong>Implementatiewet toegankelijkheidsvoorschriften producten en
          diensten</strong> (Implementation Act for accessibility requirements of
          products and services), entering into force on{" "}
          <strong>28 June 2025</strong>. The{" "}
          <strong>Autoriteit Consument & Markt (ACM)</strong> supervises e-commerce and
          electronic communications; the{" "}
          <abbr title="Autoriteit Financiële Markten">AFM</abbr> covers banking and
          financial e-commerce, the Dutch Media Authority e-books and audiovisual media,
          the <abbr title="Rijksinspectie Digitale Infrastructuur">RDI</abbr> products,
          and the Inspectie Leefomgeving en Transport passenger transport. Penalties via the
          ACM&apos;s general enforcement powers reach up to <strong>€900,000 per breach
          or 1% of annual turnover</strong>, whichever is higher.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Legal framework</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties and enforcement</a></li>
            <li><a className="hover:underline" href="#statement">Toegankelijkheidsverklaring — the statement</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Legal framework</h2>
          <p className="mt-3 text-slate-700">
            The Dutch legal stack:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Tijdelijk besluit digitale toegankelijkheid overheid</strong> (2018) — transposed Directive 2016/2102 for public-sector bodies; requires conformance with EN 301 549 and published toegankelijkheidsverklaring.</li>
            <li><strong>Implementatiewet toegankelijkheidsvoorschriften producten en diensten</strong> (2024) — transposes EAA to the private sector, effective 28 June 2025.</li>
            <li><strong>EN 301 549 v3.2.1</strong> — the European ICT accessibility standard; embeds WCAG 2.1 Level AA for web content. The Dutch act does not name it.</li>
            <li><strong>Wet handhaving consumentenbescherming (Whc)</strong> — the consumer-protection enforcement act that ACM uses to impose fines.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            The Dutch government-sector registry <strong>Dashboard Digitoegankelijk</strong>{" "}
            (dashboard.digitoegankelijk.nl) publishes status per public-sector site.
            Private-sector operators are not required to register there, but the
            Dashboard is useful to study what a government toegankelijkheidsverklaring
            looks like in practice.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in the Netherlands:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce, online marketplaces, booking platforms.</li>
            <li>Consumer-facing banking and financial services (payment accounts, credit).</li>
            <li>E-books, e-readers, and associated software.</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, 112 emergency calling).</li>
            <li>Passenger transport ticketing, real-time information, check-in services.</li>
            <li>Consumer hardware terminals (ATMs, ticket machines, check-in kiosks) and their operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) EAA as transposed:
            fewer than 10 employees <em>and</em> annual turnover / balance sheet of no more than
            €2M, providing services. Product manufacturers are <em>not</em> exempt
            regardless of size.
          </p>
          <p className="mt-3 text-slate-700">
            Scope is determined by where consumers are served, not by where the company
            is registered. A non-Dutch operator selling to Dutch consumers falls within
            ACM&apos;s reach.
          </p>
        </section>

        <section id="technical" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Technical requirements — EN 301 549
          </h2>
          <p className="mt-3 text-slate-700">
            The Dutch act points to Annex I of the Directive rather than to a standard.
            The ACM refers businesses to WCAG 2.1 Level AA and has announced WCAG 2.2 AA
            as the standard in the course of 2026. The key technical expectations:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast, 3:1 for large text.</li>
            <li>Operable — full keyboard operability, no flashing above 3 Hz, visible focus indicator.</li>
            <li>Understandable — <code>&lt;html lang=&quot;nl&quot;&gt;</code>, predictable navigation, explicit form labels and error messaging in Dutch (or the user&apos;s selected language).</li>
            <li>Robust — correct name, role and value; ARIA used consistently with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Note: EN 301 549 v4.1.1, published in September 2026, moves to WCAG 2.2. It
            gives a legal presumption of conformity only once cited in the EU Official
            Journal.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Penalties and enforcement</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>ACM administrative fines up to <strong>€900,000 per breach</strong> or <strong>1% of annual turnover</strong>, whichever is higher.</li>
            <li><em>Last onder dwangsom</em>: an order to comply, backed by penalty payments if you do not.</li>
            <li>Public naming via ACM&apos;s decision database (acm.nl/nl/publicaties) — reputational cost is significant for consumer brands.</li>
            <li>
              The Dutch Media Authority (e-books, audiovisual media) and the transport
              inspectorate can fine up to the fifth penalty category.
            </li>
            <li>
              <strong>Consumer reports</strong> — consumers can report an inaccessible
              website or app to the ACM, which also picks services to investigate itself.
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            The ACM says its enforcement depends on how large the problems are and what
            the business does to solve them. If you cannot fix a problem immediately, you
            must report it to the ACM: within one week for critical or serious problems,
            within one month for moderate or small ones.
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Toegankelijkheidsverklaring — the statement
          </h2>
          <p className="mt-3 text-slate-700">
            E-commerce providers do not need the government template. Article 6:230fb of
            the Civil Code and Annex V of the Directive require information on how the
            service meets the requirements. Include:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>A general description of the service, in an accessible format.</li>
            <li>Explanations of how the service works, including with assistive tools.</li>
            <li>How the service meets the applicable accessibility requirements.</li>
            <li>Offered in writing and orally, easy to find, accessible, and kept as long as the service runs.</li>
          </ol>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — run axe-core 4.11 against the homepage and 10 critical consumer flows.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs that add serious-severity regressions. Prevents drift between audits.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study); commission a <abbr title="International Association of Accessibility Professionals">IAAP</abbr>-certified auditor for the remainder.</li>
            <li><strong>Publish the accessibility statement</strong> on your website and app, and report problems you cannot fix immediately to the ACM.</li>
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
            For exposure specific to the Implementatiewet toegankelijkheid, consult a
            Dutch advocaat. Penalty figures cited reflect ACM&apos;s statutory maxima
            under the Whc enforcement framework.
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
