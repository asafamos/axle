import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "EAA 2025 compliance guide: requirements and audit",
  description:
    "The European Accessibility Act has been enforceable since 28 June 2025. What it requires, who it affects, and how to audit and test your site in CI.",
  keywords: [
    "EAA 2025",
    "European Accessibility Act",
    "WCAG 2.1 AA compliance",
    "accessibility CI",
    "accessibility statement EU",
    "EN 301 549",
    "digital accessibility Europe",
    "axle",
  ],
  openGraph: {
    title: "EAA 2025 compliance for developers — the practical guide",
    description:
      "What the European Accessibility Act requires, who it affects, and how to build accessibility into your CI pipeline.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/guides/eaa-2025" },
};

export default function EaaGuidePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Europe · Compliance guide
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          EAA 2025 compliance for developers
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          The European Accessibility Act (Directive (EU) 2019/882) became
          enforceable across all 27 EU member states on <strong>28 June 2025</strong>.
          This guide explains what the law actually requires in engineering
          terms — not marketing terms — and shows you how to put it in a CI
          pipeline.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li>
              <a className="hover:underline" href="#what">
                What EAA 2025 is (in plain English)
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#who">
                Who it applies to
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#what-required">
                Technical requirements — EN 301 549 / WCAG 2.1 AA
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#penalties">
                Penalties and enforcement (by member state)
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#overlays">
                Why accessibility overlay widgets don&apos;t protect you
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#how">
                How to comply — a six-step process
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#statement">
                Accessibility statement — what the EAA requires
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#axle">
                How axle helps
              </a>
            </li>
          </ol>
        </nav>

        <section id="what" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            What EAA 2025 is (in plain English)
          </h2>
          <p className="mt-3 text-slate-700">
            The European Accessibility Act (Directive (EU) 2019/882) is the EU&apos;s
            directive on accessibility requirements for certain products and
            services. It harmonises the requirements, while each member state
            sets its own authorities and penalties. Member states had until 28 June 2022
            to transpose it into national law; the act then became enforceable
            against private-sector operators on <strong>28 June 2025</strong>.
          </p>
          <p className="mt-3 text-slate-700">
            The Directive sets its own functional requirements (Annex I) and does
            not name WCAG. No harmonised standard has been cited for it yet (as
            of December 2026). <strong>EN 301 549</strong> v3.2.1, which includes{" "}
            <strong>WCAG 2.1 Level AA</strong> for web content, is the practical
            benchmark; v4.1.1 (WCAG 2.2) was published in September 2026 and
            awaits citation.
          </p>
        </section>

        <section id="who" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Who it applies to
          </h2>
          <p className="mt-3 text-slate-700">
            The EAA applies to <strong>private-sector</strong> operators
            providing any of the following to consumers in the EU:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              E-commerce: online stores, marketplaces, booking platforms,
              ticketing.
            </li>
            <li>
              Banking and financial services (consumer-facing): online banking,
              mobile banking apps, payment services.
            </li>
            <li>
              E-book services and e-readers; self-service terminals such as ATMs,
              payment, ticket and check-in machines.
            </li>
            <li>
              Services that give access to audiovisual media (apps, sites, programme
              guides).
            </li>
            <li>
              Electronic communications services, and answering of 112 emergency calls.
            </li>
            <li>
              Passenger transport by air, bus, rail and water: websites, apps,
              e-tickets, travel information and terminals (for urban, suburban and
              regional transport, only the terminals).
            </li>
            <li>
              Consumer-facing computer hardware + operating systems (e.g., a
              laptop vendor&apos;s OS).
            </li>
          </ul>
          <p className="mt-3 text-slate-700">
            <strong>Microenterprise exemption:</strong> companies with fewer
            than 10 employees <em>and</em> annual turnover or balance sheet of at most €2M that provide
            services are exempt from the service obligations. Product
            manufacturers are not exempt. National rules can differ (Belgium
            limits the exemption in time).
          </p>
          <p className="mt-3 text-slate-700">
            <strong>Non-EU companies are in scope</strong> if they offer covered
            products or services to EU consumers.
          </p>
        </section>

        <section id="what-required" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Technical requirements — EN 301 549 / WCAG 2.1 AA
          </h2>
          <p className="mt-3 text-slate-700">
            For web content, testing against{" "}
            <strong>EN 301 549 v3.2.1</strong> (WCAG 2.1 AA) means, for example:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Alt text for informative images</strong> (not for
              decorative ones — decorative images should have{" "}
              <code className="rounded bg-slate-100 px-1 text-xs">
                alt=&quot;&quot;
              </code>
              ).
            </li>
            <li>
              <strong>Keyboard-only operation</strong>: every mouse action must
              have a keyboard equivalent, and no keyboard traps.
            </li>
            <li>
              <strong>4.5:1 contrast ratio</strong> for body text, 3:1 for
              large text and for UI components and meaningful graphics.
            </li>
            <li>
              <strong>Semantic headings</strong> that reflect the structure of the
              page.
            </li>
            <li>
              <strong>Programmatic form labels</strong> associated with every
              input — <code className="rounded bg-slate-100 px-1 text-xs">
                &lt;label for=&quot;x&quot;&gt;
              </code>{" "}
              or <code className="rounded bg-slate-100 px-1 text-xs">
                aria-labelledby
              </code>
              . Placeholder text alone is not sufficient.
            </li>
            <li>
              <strong>Screen-reader support</strong> for NVDA, JAWS, VoiceOver.
              The DOM order and ARIA semantics must match the visual order.
            </li>
            <li>
              <strong>Focus visible</strong>: a clear outline or ring when an
              element has keyboard focus.
            </li>
            <li>
              <strong>No flashing content</strong> above 3 flashes per second
              (seizure risk).
            </li>
            <li>
              <strong>Page language declared</strong>:{" "}
              <code className="rounded bg-slate-100 px-1 text-xs">
                &lt;html lang=&quot;en&quot;&gt;
              </code>
              . Mark passages written in another language too.
            </li>
          </ul>
        </section>

        <section id="penalties" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Penalties and enforcement (by member state)
          </h2>
          <p className="mt-3 text-slate-700">
            The EAA requires each member state to set &quot;effective,
            proportionate and dissuasive&quot; penalties, so amounts and
            authorities differ. Maximum fines as checked against national sources
            in December 2026:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li><Link href="/guides/eaa-germany" className="font-semibold underline">Germany</Link>: up to €100,000; the authority can order a non-compliant service to stop.</li>
            <li><Link href="/guides/eaa-france" className="font-semibold underline">France</Link>: up to €7,500 per offence for a company (€15,000 for a repeat offence).</li>
            <li><Link href="/guides/eaa-italy" className="font-semibold underline">Italy</Link>: €5,000 to €40,000; up to 5% of turnover only for companies above €500 million that ignore AgID&apos;s formal notice.</li>
            <li><Link href="/guides/eaa-spain" className="font-semibold underline">Spain</Link>: set by sector law, with a fallback maximum of €1,000,000.</li>
            <li><Link href="/guides/eaa-netherlands" className="font-semibold underline">Netherlands</Link>: the ACM can fine up to €900,000 or 1% of turnover.</li>
            <li><Link href="/guides/eaa-ireland" className="font-semibold underline">Ireland</Link>: up to €60,000 and/or 18 months&apos; imprisonment on indictment; company officers can be liable.</li>
            <li><Link href="/guides/eaa-belgium" className="font-semibold underline">Belgium</Link> (e-commerce and banking): up to €80,000 or 4% of turnover; €200,000 or 6% for bad faith.</li>
            <li><Link href="/guides/eaa-austria" className="font-semibold underline">Austria</Link>: up to €80,000 (€50,000 for small and medium-sized enterprises).</li>
            <li><Link href="/guides/eaa-sweden" className="font-semibold underline">Sweden</Link>: SEK 10,000 to SEK 10 million.</li>
            <li><Link href="/guides/eaa-poland" className="font-semibold underline">Poland</Link>: up to ten times the average monthly wage, never more than 10% of turnover.</li>
            <li><Link href="/guides/eaa-portugal" className="font-semibold underline">Portugal</Link>: up to €44,891.81 for companies.</li>
            <li><Link href="/guides/eaa-denmark" className="font-semibold underline">Denmark</Link>: fines with no amount set in the Act.</li>
          </ul>
          <p className="mt-3 text-slate-700">
            National authorities can also order fixes by a deadline, and several
            countries let consumers or organisations complain or go to court. The
            country guides link the details.
          </p>
        </section>

        <section id="overlays" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Why accessibility overlay widgets don&apos;t protect you
          </h2>
          <p className="mt-3 text-slate-700">
            If you&apos;re looking at this page because a vendor offered to
            &quot;make you EAA-compliant&quot; with a JavaScript widget that
            adds a small button to your site, stop. In January 2025 the FTC
            announced an order requiring accessiBe to pay{" "}
            <strong>$1,000,000</strong> over deceptive claims that its widget
            could make any website WCAG compliant.
          </p>
          <p className="mt-3 text-slate-700">
            From an EAA standpoint, an overlay does not by itself make a service
            meet the requirements: it changes the page after it loads and cannot know
            what your images show or what your controls do.
          </p>
          <p className="mt-3 text-slate-700">
            A{" "}
            <a
              className="underline"
              href="https://doi.org/10.1145/3663548.3675650"
              target="_blank"
              rel="noopener"
            >
              2024 study of blind and low-vision web users
            </a>{" "}
            (Makati, Tigwell and Shinohara, ASSETS 2024) reports that overlays
            sometimes clashed with users&apos; screen readers, and that as many as
            42% of survey respondents had stopped using websites with overlays.
          </p>
        </section>

        <section id="how" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How to comply — a six-step process
          </h2>
          <ol className="mt-3 list-decimal space-y-3 ps-6 text-slate-700">
            <li>
              <strong>Baseline scan.</strong> Run axe-core 4.11 against your
              homepage + 3-5 representative pages. Some findings are quick to fix
              (missing alt, missing label); others need real work.
            </li>
            <li>
              <strong>Fix at the source.</strong> Edit your React / Vue /
              WordPress / Next.js / Astro templates — do not wrap a band-aid
              script over a broken page: a widget does not by itself make a site
              meet EN 301 549.
            </li>
            <li>
              <strong>Accessibility in CI.</strong> Install an accessibility
              scanner in your pull-request pipeline. Fail the build at a
              severity threshold you can actually maintain (
              <code className="rounded bg-slate-100 px-1 text-xs">serious</code>{" "}
              is a good starting point). This is what prevents regressions in
              the months between audits.
            </li>
            <li>
              <strong>Manual audit for the long tail.</strong> Automated tools
              (such as axe-core) do not catch everything: Deque&apos;s study put coverage
              at about 57% of issues by volume.
              Cognitive load, screen-reader flow, form error recovery, and
              video captioning can only be fully assessed by a human. Budget
              for one accessibility auditor engagement per year.
            </li>
            <li>
              <strong>Publish the accessibility information.</strong> Explain in
              your terms and conditions, or an equivalent document, how the
              service meets the requirements (see below). Public-sector sites
              have a separate statement duty under Directive (EU) 2016/2102.
            </li>
            <li>
              <strong>Keep a record.</strong> Retain scan reports and PR review
              notes, so you can show an authority what was found and when it was
              fixed.
            </li>
          </ol>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Accessibility statement — what the EAA requires
          </h2>
          <p className="mt-3 text-slate-700">
            For services, Article 13 and Annex V require the provider to explain,
            in its terms and conditions or an equivalent document, how the service
            meets the accessibility requirements. Make it available to the public
            in written and oral form, including in accessible formats, and keep it
            for as long as the service runs. Where applicable it contains:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>A general description of the service in accessible formats.</li>
            <li>Descriptions and explanations needed to understand how the service works.</li>
            <li>A description of how the relevant requirements of Annex I are met.</li>
          </ol>
          <p className="mt-3 text-slate-700">
            National laws can add to this: Germany, for example, requires naming
            the market surveillance authority. The familiar statement with a
            &quot;fully / partially compliant&quot; status comes from the
            public-sector directive (2016/2102).
          </p>
          <p className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            axle&apos;s{" "}
            <Link href="/statement" className="font-semibold underline">
              statement generator
            </Link>{" "}
            produces a Hebrew draft for Israeli תקנה 35 only. It does not produce
            EAA service information.
          </p>
        </section>

        <section id="axle" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            How axle helps
          </h2>
          <p className="mt-3 text-slate-700">
            axle is a CI toolkit that checks for machine-detectable WCAG 2.1 AA
            issues on every release, not just at audit time.
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>GitHub Action</strong>. Scans every pull request with
              axe-core 4.11, blocks merges when violations exceed your
              threshold. With an Anthropic API key, Claude Sonnet adds a
              suggested fix for each finding to the PR comment.
            </li>
            <li>
              <strong>Platform plugins</strong> for Netlify, Cloudflare Pages,
              and Vercel. Same scan, your existing pipeline.
            </li>
            <li>
              <strong>WordPress plugin</strong>. Scans your own WordPress pages
              from inside wp-admin, including staging sites behind a VPN.
            </li>
            <li>
              <strong>Hebrew statement generator</strong> for Israeli תקנה 35,
              with an optional hosted URL on paid plans.
            </li>
          </ul>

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
              href="/statement"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Generate a statement
            </Link>
            <Link
              href="/#pricing"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              See pricing
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            <strong>Disclaimer:</strong> This guide is written for engineering
            teams. It is <em>not</em> legal advice and does not substitute for
            a qualified accessibility auditor. For specific legal exposure in
            a given member state, consult a lawyer admitted in that
            jurisdiction.
          </p>
          <p className="mt-3">
            Updated: 7 December 2026. Revised when the law or EN 301 549
            changes. Factual corrections welcome:{" "}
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
