import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Early adopters & signals — axle (May 2026 snapshot)",
  description:
    "A May 2026 snapshot of axle's early adoption signals: VS Code installs, GitHub stars and npm downloads. No testimonials.",
  keywords: [
    "axle case studies",
    "axle adoption",
    "axle real users",
    "axle early adopters",
    "axle",
  ],
  openGraph: {
    title: "axle — early adopter signals and real numbers",
    description:
      "A May 2026 snapshot. No testimonials.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          axle · adoption signals (May 2026 snapshot)
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Early adopters & signals
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          These figures are a <strong>May 2026 snapshot</strong>, taken shortly
          after launch. We don&apos;t have testimonials. We&apos;re showing the
          adoption signals we had so you can calibrate whether axle is the right
          stage of product for your situation. If you need
          &ldquo;1,000 teams trust us,&rdquo; we&apos;re not there.
        </p>

        <hr className="my-10 border-slate-300" />

        <h2 className="text-2xl font-semibold text-slate-900">
          What we could measure in May 2026
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Stat
            label="VS Code installs"
            value="7"
            sub="asafamos.axle-a11y · Microsoft Marketplace"
            link="https://marketplace.visualstudio.com/items?itemName=asafamos.axle-a11y"
          />
          <Stat
            label="VS Code rating"
            value="5.0 ★"
            sub="1 review · weighted 4.50"
            link="https://marketplace.visualstudio.com/items?itemName=asafamos.axle-a11y&ssr=false#review-details"
          />
          <Stat
            label="GitHub stars (axle-action)"
            value="5"
            sub="organic — no promotion yet"
            link="https://github.com/asafamos/axle-action"
          />
          <Stat
            label="npm downloads (axle-mcp)"
            value="127"
            sub="first 24h post-publish · mix of mirror crawlers + real installs"
            link="https://www.npmjs.com/package/axle-mcp"
          />
          <Stat
            label="Paid customers"
            value="0"
            sub="None yet."
            link="/why-axle"
          />
        </div>

        <hr className="my-10 border-slate-300" />

        <h2 className="text-2xl font-semibold text-slate-900">
          The one real review we have so far
        </h2>
        <div className="mt-4 rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-2xl font-semibold text-slate-900">★★★★★</p>
          <p className="mt-2 text-sm text-slate-600">
            VS Code Marketplace, 5/5, weighted rating 4.50. The reviewer
            chose not to leave a name or comment — only the star rating.
            We&apos;re listing it as-is rather than dressing it up as a
            testimonial.
          </p>
        </div>

        <hr className="my-10 border-slate-300" />

        <h2 className="text-2xl font-semibold text-slate-900">
          What we&apos;re looking for
        </h2>
        <ul className="mt-3 space-y-2 text-slate-800">
          <li>
            <strong>3-5 paying customers</strong> on the Team or Business
            tier — to validate the pricing thesis and to put real names + use
            cases here.
          </li>
          <li>
            <strong>1 case study with an accessibility consultant or
            agency</strong>.
          </li>
          <li>
            <strong>5+ public adopters who let us list them</strong> — even
            free-tier users running the GitHub Action on a real repo
            counts. If you&apos;re willing to be named here, mail us; we&apos;ll
            do a 30-min audit of your CI setup as a thank-you.
          </li>
        </ul>

        <hr className="my-12 border-slate-300" />

        <div className="rounded-lg border border-slate-300 bg-white p-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            Want to be on this page?
          </h2>
          <p className="mt-3 text-slate-700">
            We&apos;re actively looking for early adopters who&apos;ll let us
            tell their story honestly — including the parts where axle
            wasn&apos;t the right fit. Easiest path: book a 15-min demo on
            your actual codebase.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-800"
            >
              📅 Book a 15-min demo
            </Link>
            <a
              href="mailto:info@axlescan.com?subject=axle%20early%20adopter%20%E2%80%94%20list%20us"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-900 hover:bg-slate-100"
            >
              Email instead
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Comparison-shopping?{" "}
            <Link className="underline" href="/why-axle">
              /why-axle
            </Link>{" "}
            ·{" "}
            <Link className="underline" href="/compare">
              /compare
            </Link>{" "}
            ·{" "}
            <Link className="underline" href="/pricing">
              /pricing
            </Link>{" "}
            ·{" "}
            <Link className="underline" href="/roadmap">
              /roadmap
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}

function Stat({
  label,
  value,
  sub,
  link,
}: {
  label: string;
  value: string;
  sub: string;
  link: string;
}) {
  return (
    <Link
      href={link}
      target={link.startsWith("http") ? "_blank" : undefined}
      rel={link.startsWith("http") ? "noopener" : undefined}
      className="block rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-400"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-600">{sub}</p>
    </Link>
  );
}
