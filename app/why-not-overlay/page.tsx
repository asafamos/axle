import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Do accessibility overlays work? Problems and evidence",
  description:
    "accessiBe, UserWay and AudioEye patch pages with JavaScript at runtime. The FTC required accessiBe to pay $1M (January 2025). What overlays miss, and what to do instead.",
  keywords: [
    "accessibility overlay",
    "accessiBe FTC",
    "accessibility overlay problems",
    "do accessibility overlays work",
    "WCAG overlay widget",
    "EAA overlay compliance",
    "axle",
  ],
  openGraph: {
    title: "Why accessibility overlay widgets don't work",
    description:
      "The FTC $1M settlement, research with blind and low-vision users, and what to fix at the source instead.",
    type: "article",
  },
  alternates: { canonical: "/why-not-overlay" },
};

const STUDY_URL = "https://doi.org/10.1145/3663548.3675650";

export default function WhyNotOverlayPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-red-700">
            The evidence · Updated December 2026
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Why accessibility overlay widgets don&apos;t work.
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            If you are considering a JavaScript overlay that promises to make
            your site &quot;WCAG compliant&quot; at the click of a button, read
            this first. The short version: a widget cannot do that on its own.
          </p>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            1. The $1M FTC settlement (January 2025)
          </h2>
          <p className="mt-4 text-slate-700">
            In January 2025 the Federal Trade Commission announced a{" "}
            <strong>$1,000,000 settlement</strong> with accessiBe, a major
            overlay vendor. The FTC alleged that:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              The company misrepresented the ability of its tool to make any
              website compliant with WCAG.
            </li>
            <li>
              It presented reviews and endorsements as independent without
              disclosing its connections to them.
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            2. What blind and low-vision users reported
          </h2>
          <p className="mt-4 text-slate-700">
            Tlamelo Makati, Garreth W. Tigwell and Kristen Shinohara studied
            overlays with a survey and interviews of blind and low-vision web
            users (
            <a
              className="underline"
              href={STUDY_URL}
              target="_blank"
              rel="noopener"
            >
              <em>
                The Promise and Pitfalls of Web Accessibility Overlays for Blind
                and Low Vision Users
              </em>
            </a>
            , ASSETS 2024). Among what they report:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              As many as <strong>42%</strong> of survey respondents had stopped
              using websites with overlays, most often because the site was less
              accessible than before the overlay was added.
            </li>
            <li>
              In interviews, overlays sometimes clashed with the user&apos;s own
              screen reader.
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            3. What a script cannot know
          </h2>
          <p className="mt-4 text-slate-700">
            An overlay runs after the page loads. It can change colours or text
            size, but it cannot tell what an image shows, what an unlabelled
            button does, or whether the keyboard order makes sense. Those need a
            change to the page itself.
          </p>
          <p className="mt-3 text-slate-700">
            Practical test: use your own site with the keyboard and a screen
            reader, once with the widget on and once with it off, and note what
            you still cannot do.
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-900">
            4. What helps instead
          </h2>
          <ol className="mt-4 list-decimal space-y-3 ps-6 text-slate-700">
            <li>
              <strong>Fix at the source.</strong> Edit your HTML, CSS and
              templates until the serious problems are gone.
            </li>
            <li>
              <strong>Catch regressions in CI.</strong> Put a scanner in your
              pull-request pipeline so new problems are seen before they ship.
            </li>
            <li>
              <strong>Have a person test it.</strong> In Deque&apos;s 2021 study, automated
              testing with axe caught about 57% of accessibility issues by volume. The rest needs manual
              testing, ideally by a qualified auditor.
            </li>
            <li>
              <strong>Publish an accessibility statement.</strong> Many rules
              expect one; check which apply to you. Date it and name a contact.
            </li>
            <li>
              <strong>Keep records.</strong> Scan reports and notes of what you
              fixed show what you did and when. Ask a lawyer what weight they
              carry in your situation.
            </li>
          </ol>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Try the alternative free.
          </h2>
          <p className="mt-4 text-slate-700">
            axle scans with axe-core 4.11 and points at the code to change. The
            GitHub Action and CLI are free (AI fix suggestions there use your own
            Anthropic key); paid plans add hosted AI fixes in the web scan, the
            WordPress plugin and VS Code. axle never adds a widget to your site.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/#pricing"
              className="rounded-md bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              See pricing
            </Link>
            <Link
              href="/alternatives/accessibe"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              vs accessiBe
            </Link>
            <Link
              href="/alternatives/userway"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              vs UserWay
            </Link>
            <Link
              href="/alternatives/audioeye"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              vs AudioEye
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
