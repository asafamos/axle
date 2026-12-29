import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA in Sweden — Tillgänglighetslagen for developers",
  description:
    "Sweden transposed the EAA via lagen om vissa produkters och tjänsters tillgänglighet. Post- och telestyrelsen (PTS) supervises e-commerce, banking and electronic communications (Digitaliseringsmyndigheten from 1 January 2027). A practical engineering guide for teams shipping to the Swedish market.",
  keywords: [
    "EAA Sweden",
    "tillgänglighetslagen",
    "PTS tillgänglighet",
    "svensk tillgänglighet",
    "WCAG Sverige",
    "tillgänglighetsredogörelse",
    "axle",
  ],
  openGraph: {
    title: "EAA in Sweden — Tillgänglighetslagen",
    description:
      "What Swedish law requires, who it applies to, PTS supervision, and CI-first compliance.",
    type: "article",
    locale: "sv_SE",
  },
  alternates: { canonical: "/guides/eaa-sweden" },
};

export default function SwedenPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Sverige · EAA-guide
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA in Sweden — Tillgänglighetslagen
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Sweden transposed the European Accessibility Act through{" "}
          <strong>Lag (2023:254) om vissa produkters och tjänsters tillgänglighet</strong>{" "}
          — popularly the <em>Tillgänglighetslagen</em>. It has applied since{" "}
          <strong>28 June 2025</strong>. <strong>Post- och telestyrelsen (PTS)</strong>{" "}
          supervises e-commerce, banking and electronic communications services and
          coordinates supervision; from 1 January 2027 that role belongs to{" "}
          <strong>Digitaliseringsmyndigheten</strong>. Other authorities cover
          audiovisual media access, e-books and passenger transport. Administrative
          fines (<em>sanktionsavgift</em>) range from SEK 10,000 to{" "}
          <strong>SEK 10 million</strong>, set by the seriousness and extent of the
          breach and other circumstances.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Innehåll
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#what">Legal framework — DOS + Tillgänglighetslagen</a></li>
            <li><a className="hover:underline" href="#who">Who it applies to</a></li>
            <li><a className="hover:underline" href="#technical">Technical requirements — EN 301 549</a></li>
            <li><a className="hover:underline" href="#penalties">Penalties — sanktionsavgift</a></li>
            <li><a className="hover:underline" href="#statement">Service accessibility information</a></li>
            <li><a className="hover:underline" href="#how">How to comply — CI-first</a></li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Legal framework</h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><strong>Lag (2018:1937) om tillgänglighet till digital offentlig service (DOS-lagen)</strong> — transposed Directive 2016/2102 for public-sector bodies. DIGG supervises (Digitaliseringsmyndigheten from 1 January 2027).</li>
            <li><strong>Lag (2023:254) om vissa produkters och tjänsters tillgänglighet (Tillgänglighetslagen)</strong> — transposed the EAA (Directive 2019/882) to private-sector operators. Effective 28 June 2025.</li>
            <li><strong>EN 301 549 v3.2.1</strong> — European ICT accessibility standard built on WCAG 2.1; cited in the Official Journal for the public-sector directive (2016/2102), not for the EAA as of December 2026.</li>
            <li><strong>Diskrimineringslagen (2008:567)</strong> — pre-existing discrimination framework; <em>bristande tillgänglighet</em> (inadequate accessibility) is a form of discrimination; the Equality Ombudsman (DO) can sue on a consenting person&apos;s behalf.</li>
          </ul>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">Who it applies to</h2>
          <p className="mt-3 text-slate-700">
            In-scope services for consumers in Sweden:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>E-commerce (Boozt, Nelly, etc.), online marketplaces, booking platforms.</li>
            <li>Consumer-facing banking and financial services (Swish, Klarna, bank apps).</li>
            <li>E-books, e-readers, and associated software (Storytel, BookBeat).</li>
            <li>Consumer-facing electronic communications (messaging, VoIP, 112 emergency calls).</li>
            <li>Passenger transport (e.g. SJ): websites, apps, e-tickets, travel information and self-service terminals; for urban and regional transport (e.g. SL) only the terminals.</li>
            <li>Consumer hardware terminals (ATMs, payment terminals, ticket and check-in machines) and their operating systems.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption</strong> per Article 4(5) EAA: fewer
            than 10 employees <em>and</em> annual turnover / balance sheet under €2M,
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
            <li>Perceivable — alt text, captions for prerecorded video, 4.5:1 body contrast, 3:1 for large text.</li>
            <li>Operable — full keyboard navigability, no flashing above 3 Hz, visible focus indicator.</li>
            <li>Understandable — <code>&lt;html lang=&quot;sv&quot;&gt;</code>, predictable navigation, explicit form labels in Swedish (Swedish personnummer format, Swedish address structure).</li>
            <li>Robust — valid HTML, ARIA consistent with DOM semantics.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Sweden-specific UX patterns worth getting right: BankID flows, Swish QR
            codes, personnummer input with the <em>ÅÅÅÅMMDD-XXXX</em> format, and
            handling of the å/ä/ö characters in names and addresses. The language
            declaration matters for screen-reader pronunciation — Swedish phonology
            diverges materially from Danish and Norwegian despite written similarity.
          </p>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties — sanktionsavgift
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><em>Sanktionsavgift</em> from SEK 10,000 to <strong>SEK 10 million</strong>, based on seriousness, extent and other circumstances; none in minor cases.</li>
            <li>Orders to remedy shortcomings can be combined with a conditional fine (<em>vite</em>).</li>
            <li><strong>Diskrimineringsombudsmannen (DO)</strong> can sue under the Diskrimineringslagen for a person who consents; the remedy is discrimination compensation.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            PTS describes its process: it asks the provider to fix shortcomings within a
            set time; if that fails it can issue an order, with or without{" "}
            <em>vite</em>, or impose a <em>sanktionsavgift</em>.
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Service accessibility information
          </h2>
          <p className="mt-3 text-slate-700">
            The <em>tillgänglighetsredogörelse</em> is a public-sector duty under
            DOS-lagen. Under Tillgänglighetslagen a service provider must instead
            prepare information on how the service meets the accessibility
            requirements, give the public access to it in written and oral form in an
            accessible way, and keep it for as long as the service is provided.
          </p>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — CI-first approach
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li><strong>Baseline scan</strong> — axe-core 4.11 against the Swedish-locale homepage and 10 critical flows.</li>
            <li><strong>Fix at source</strong> — an overlay widget does not by itself make a site meet EN 301 549; fix the pages themselves.</li>
            <li><strong>CI gate</strong> — fail PRs on serious-severity regressions to prevent drift.</li>
            <li><strong>Annual human audit</strong> — axe-core catches ~57% of accessibility issues by volume (Deque&apos;s own 2021 study). Commission an IAAP-certified auditor for the remainder. Funka and Useit are Swedish consultancies that have published accessibility reviews.</li>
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
            <strong>Disclaimer:</strong> written for engineering teams. Not legal
            advice. For exposure specific to Tillgänglighetslagen, consult a Swedish
            advokat. The sanktionsavgift range cited is from Lag (2023:254).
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
