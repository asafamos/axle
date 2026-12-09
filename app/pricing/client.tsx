"use client";

import { useState } from "react";

type Cycle = "monthly" | "annual";

// Site is the only paid plan on sale (see app/api/polar/checkout).
const SITE_MONTHLY = 19;
const SITE_ANNUAL_TOTAL = 190; // ~17% off: 12 months for the price of 10

export default function PricingClient() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  const sitePrice = cycle === "annual" ? SITE_ANNUAL_TOTAL / 12 : SITE_MONTHLY;
  const siteSaving = SITE_MONTHLY * 12 - SITE_ANNUAL_TOTAL;

  return (
    <>
      <div className="mt-8 inline-flex items-center rounded-lg border border-slate-200 bg-white p-1 text-sm font-medium">
        <button
          onClick={() => setCycle("monthly")}
          className={`rounded-md px-4 py-2 transition ${
            cycle === "monthly"
              ? "bg-slate-900 text-white"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setCycle("annual")}
          className={`rounded-md px-4 py-2 transition ${
            cycle === "annual"
              ? "bg-slate-900 text-white"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          Annual
          <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-800">
            Save ~17%
          </span>
        </button>
      </div>

      <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-2">
        <Plan
          tier="Open"
          price={0}
          cycle={cycle}
          highlight={false}
          tagline="Free forever for solo developers and OSS"
          features={[
            "No repository limit",
            "Unlimited PR scans",
            "axe-core 4.11 engine",
            "Sticky PR comments",
            "Hebrew statement generator",
            "Bring-your-own Anthropic key (AI fixes billed to you)",
          ]}
          cta={{
            label: "Install GitHub Action →",
            href: "https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci",
            external: true,
          }}
        />
        <Plan
          tier="Site"
          price={sitePrice}
          cycle={cycle}
          highlight={true}
          tagline="One website. Hosted AI fixes, no Anthropic key needed."
          saving={cycle === "annual" ? `Save $${siteSaving} / year` : undefined}
          features={[
            "1 website",
            "Hosted AI fixes: on the web, in the WordPress plugin and in VS Code",
            "No daily limit on scans or AI fixes",
            "Hebrew accessibility statement, publishable at a permanent URL",
          ]}
          cta={{
            label:
              cycle === "annual" ? "Subscribe annually →" : "Subscribe monthly →",
            href: `/api/polar/checkout?plan=site&cycle=${cycle}`,
            external: false,
            startCheckout: { plan: "site", cycle },
          }}
        />
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        14-day money-back guarantee. Cancel anytime.
      </p>
    </>
  );
}

type CTA = {
  label: string;
  href: string;
  external: boolean;
  startCheckout?: { plan: "site"; cycle: Cycle };
};

function Plan(props: {
  tier: string;
  price: number;
  cycle: Cycle;
  highlight: boolean;
  tagline: string;
  saving?: string;
  features: string[];
  cta: CTA;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [errContact, setErrContact] = useState<string | null>(null);

  async function startCheckout() {
    if (!props.cta.startCheckout) return;
    setSubmitting(true);
    setErr(null);
    setErrContact(null);
    try {
      const res = await fetch("/api/polar/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: props.cta.startCheckout.plan,
          cycle: props.cta.startCheckout.cycle,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        // data.error is written for the customer's eyes by the route; the
        // internal detail stays in the server log.
        if (typeof data.contact === "string") setErrContact(data.contact);
        throw new Error(data.error || "Could not start checkout. Please try again.");
      }
      window.location.href = data.url;
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not start checkout");
      setSubmitting(false);
    }
  }

  const priceDisplay =
    props.price === 0
      ? "$0"
      : `$${props.price % 1 === 0 ? props.price : props.price.toFixed(2)}`;

  return (
    <div
      className={`flex flex-col rounded-xl border-2 bg-white p-6 ${
        props.highlight
          ? "border-emerald-500 shadow-lg ring-1 ring-emerald-100"
          : "border-slate-200"
      }`}
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-xl font-bold text-slate-900">{props.tier}</h3>
        {props.highlight ? (
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
            Recommended
          </span>
        ) : null}
      </div>

      <div className="mt-4">
        <span className="text-4xl font-bold tracking-tight text-slate-900">
          {priceDisplay}
        </span>
        {props.price !== 0 ? (
          <span className="text-slate-500">/mo</span>
        ) : (
          <span className="ml-1 text-slate-500">forever</span>
        )}
      </div>
      {props.saving ? (
        <p className="mt-1 text-xs font-semibold text-emerald-700">
          {props.saving}
        </p>
      ) : props.cycle === "annual" && props.price === 0 ? (
        <p className="mt-1 text-xs text-slate-500">No annual discount needed</p>
      ) : (
        <p className="mt-1 text-xs text-slate-500">&nbsp;</p>
      )}

      <p className="mt-3 text-sm text-slate-700">{props.tagline}</p>

      <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
        {props.features.map((f) => (
          <li key={f} className="flex items-start">
            <span className="mt-0.5 mr-2 inline-block text-emerald-700">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {props.cta.external ? (
          <a
            href={props.cta.href}
            target="_blank"
            rel="noopener"
            className={`block w-full rounded-md px-4 py-3 text-center text-sm font-semibold transition ${
              props.highlight
                ? "bg-emerald-700 text-white hover:bg-emerald-800"
                : "border border-slate-900 text-slate-900 hover:bg-slate-50"
            }`}
          >
            {props.cta.label}
          </a>
        ) : (
          <button
            type="button"
            onClick={startCheckout}
            disabled={submitting}
            className={`block w-full rounded-md px-4 py-3 text-center text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
              props.highlight
                ? "bg-emerald-700 text-white hover:bg-emerald-800"
                : "border border-slate-900 text-slate-900 hover:bg-slate-50"
            }`}
          >
            {submitting ? "Loading..." : props.cta.label}
          </button>
        )}
        {err ? (
          <p className="mt-2 text-xs text-rose-700" role="alert">
            {err}
            {errContact ? (
              <>
                {" "}
                <a
                  href={`mailto:${errContact}?subject=${encodeURIComponent(
                    `axle ${props.tier} — ${props.cycle} plan`,
                  )}`}
                  className="font-semibold underline"
                >
                  Email {errContact}
                </a>
              </>
            ) : null}
          </p>
        ) : null}
      </div>
    </div>
  );
}
