import type { Metadata } from "next";
import Link from "next/link";
import PricingClient from "./client";

export const metadata: Metadata = {
  title: "axle pricing — free · $19/mo Site · $49/mo Team · $299/mo Business",
  description:
    "Open: free forever, 1 repo, bring your own Anthropic key. Site: $19/mo — hosted AI fixes for one website, no Anthropic key needed (ideal for WordPress). Team: $49/mo, up to 10 repos. Business: $299/mo, unlimited repos + priority email support. Annual saves up to 20%.",
  keywords: [
    "axle pricing",
    "accessibility CI pricing",
    "WCAG CI cost",
    "a11y CI pricing",
    "axle plans",
  ],
  openGraph: {
    title: "axle pricing — free · $19/mo Site · $49/mo Team · $299/mo Business",
    description:
      "Four plans. Open is free forever for 1 repo. Site is $19/mo — hosted AI fixes for one website, no Anthropic key needed. Team adds multi-repo. Business adds unlimited repos + priority email support.",
    type: "website",
    locale: "en_US",
  },
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  const siteEnabled = Boolean(process.env.POLAR_PRODUCT_ID_SITE);
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          axle · pricing
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Simple, no-seat pricing
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-700">
          {siteEnabled
            ? "Four plans. Start free, or unlock hosted AI fixes for a single site from $19/mo — no CI setup, no Anthropic key. No per-developer fees, no artificial PR limits, cancel anytime. Annual billing saves up to 20%."
            : "Three plans. No per-developer fees, no artificial PR limits, cancel anytime. Annual billing saves about 20% on Team and Business."}
        </p>

        <PricingClient siteEnabled={siteEnabled} />

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900">What&apos;s included in every plan</h2>
          <ul className="mt-4 list-disc space-y-2 ps-6 text-slate-700">
            <li>WCAG 2.1 / 2.2 AA scanning via axe-core 4.11 (the same engine Microsoft Accessibility Insights and Google Lighthouse use).</li>
            <li>GitHub Action, npm CLI, Netlify / Cloudflare Pages / Vercel / WordPress plugins. Same engine on every surface.</li>
            <li>Sticky PR comment with severity counts and an impact label on each violation, downloadable JSON + markdown report artifact.</li>
            <li>Hebrew accessibility statement generator (runs locally in your browser, no signup).</li>
            <li>EN 301 549 / EAA / ADA / Section 508 reference guides.</li>
            <li>No runtime overlay widget injection — ever.</li>
          </ul>
        </section>

        <section className="mt-16 grid gap-6 sm:grid-cols-3">
          <Detail
            title="Plan limits explained"
            body={
              <ul className="list-disc space-y-1 ps-5">
                <li><strong>1 repo</strong> on Open is per GitHub user / org.</li>
                <li><strong>Up to 10 repos</strong> on Team.</li>
                <li><strong>Unlimited repos</strong> on Business covers all your orgs.</li>
                <li>Each plan includes unlimited PR scans, no per-scan fee.</li>
              </ul>
            }
          />
          <Detail
            title="AI fixes — what you actually pay for"
            body={
              <>
                <p>Open uses your own Anthropic key — Claude calls billed to you directly. Paid plans include hosted AI fixes (we manage the key + the prompt cache).</p>
                <p className="mt-2">There is no fixed monthly cap on hosted fixes today. If usage is far outside what a plan is meant for, we will contact you before limiting anything.</p>
              </>
            }
          />
          <Detail
            title="Statement languages"
            body={
              <>
                <p>The statement generator is Hebrew today (free, in your browser), and any paid plan can publish the result at a permanent public URL.</p>
                <p className="mt-2">German, French, Italian and Spanish statements, with each country&apos;s regulator references, are on the <Link href="/roadmap" className="underline">roadmap</Link> and are not built yet.</p>
              </>
            }
          />
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>
          <div className="mt-6 space-y-4">
            <Faq
              q="Can I switch plans later?"
              a="Yes. Upgrades are immediate, downgrades take effect at the end of the current billing period. No proration penalty."
            />
            <Faq
              q="What payment methods do you accept?"
              a="Credit cards via Polar (our merchant of record). Polar handles VAT for EU buyers automatically. SEPA / wire on Business plan upon request."
            />
            <Faq
              q="Do you offer a free trial of paid plans?"
              a={
                <>
                  There is no free trial. Every paid plan has a 14-day full
                  refund window: cancel within 14 days for any reason and we
                  refund the payment.{" "}
                  <Link href="/free-scan" className="underline">
                    The free scan
                  </Link>{" "}
                  also works without an account if you just want to see what we
                  detect.
                </>
              }
            />
            <Faq
              q="Self-hosted?"
              a={
                <>
                  The free tier is already self-hosted (the GitHub Action runs
                  in your runner, the CLI runs anywhere). For air-gapped /
                  on-prem AI-fix backends, contact{" "}
                  <a className="underline" href="mailto:info@axlescan.com">
                    info@axlescan.com
                  </a>
                  .
                </>
              }
            />
            <Faq
              q="Affiliate / partner program?"
              a={
                <>
                  Yes — 30% recurring on every Team / Business plan you refer.
                  See{" "}
                  <Link href="/partners" className="underline">
                    /partners
                  </Link>
                  .
                </>
              }
            />
            <Faq
              q="GDPR / data processing?"
              a="Hosted on Vercel and Upstash Redis. The code snippet you submit for an AI fix is sent to Anthropic's API (no-training by default). See the privacy policy for the full list of what we store; for a data-processing agreement, email info@axlescan.com."
            />
            <Faq
              q="Is there a limit on hosted AI fixes?"
              a="There is no fixed monthly cap today. If usage is far outside what a plan is meant for, we will contact you before limiting anything. The web scan form allows 3 scans a day; the GitHub Action and CLI run on your own machine with no limit."
            />
            <Faq
              q="Money-back guarantee?"
              a="14-day no-questions-asked refund on every paid plan. After that, monthly cancellation. You can cancel anytime; monthly billing has no long-term commitment."
            />
          </div>
        </section>

        <section className="mt-16 rounded-lg border border-slate-200 bg-white p-6 text-center">
          <h2 className="text-xl font-bold text-slate-900">
            Still deciding?
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            Run a free scan first — no account, no credit card. See the
            findings on the page and get the top issues by email.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/free-scan"
              className="rounded-md bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Free scan →
            </Link>
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              target="_blank"
              rel="noopener"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Install GitHub Action (Open) →
            </a>
            <Link
              href="/docs"
              className="rounded-md border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Read the docs
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          Updated: 27 April 2026. Prices in USD. Polar.sh is the merchant of
          record and handles VAT, sales-tax compliance, and reverse-charge for
          EU buyers automatically.
        </footer>
      </article>
    </main>
  );
}

function Detail({ title, body }: { title: string; body: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">{title}</h3>
      <div className="mt-3 text-sm text-slate-700">{body}</div>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: React.ReactNode }) {
  return (
    <details className="rounded-lg border border-slate-200 bg-white p-5">
      <summary className="cursor-pointer font-semibold text-slate-900">{q}</summary>
      <div className="mt-3 text-sm text-slate-700">{a}</div>
    </details>
  );
}
