import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shopify accessibility — WCAG 2.1 AA for storefronts, themes, checkout (2026)",
  description:
    "Practical accessibility for Shopify merchants: theme audit, Liquid template patterns, Checkout customisations, product-page compliance, and the regulatory pressure every DTC brand faces under EAA 2025, ADA, and Israeli תקנה 35.",
  keywords: [
    "Shopify accessibility",
    "Shopify WCAG",
    "Shopify a11y",
    "Liquid accessibility",
    "Shopify EAA 2025",
    "Shopify ADA lawsuit",
    "axle",
  ],
  openGraph: {
    title: "Shopify accessibility — a practical WCAG 2.1 AA guide",
    description:
      "What to audit on a Shopify theme, where ADA lawsuits hit hardest, and how to keep the store compliant at scale.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/guides/shopify-accessibility" },
};

export default function ShopifyAccessibilityPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Shopify · accessibility engineering
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900">
          Shopify accessibility — the practical guide
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Shopify stores are a frequent target of ADA website-accessibility lawsuits in the United States. UsableNet counted more than 5,000 ADA digital accessibility lawsuits in 2025, about 70% of them against e-commerce. In EcomBack&apos;s separate 2025 count, Shopify was the most-sued named platform (33% of suits), second only to custom-coded sites.
          This guide walks through the Shopify-specific places to audit, common
          Liquid-template pitfalls, Checkout customisation limits, and how to keep a
          store compliant as the catalogue grows.
        </p>

        <nav className="mt-8 rounded-lg border border-slate-200 bg-white p-4 text-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contents
          </div>
          <ol className="mt-2 list-decimal space-y-1 ps-6 text-slate-700">
            <li><a className="hover:underline" href="#theme">Pick (or audit) an accessible theme</a></li>
            <li><a className="hover:underline" href="#product-pages">Product pages — where to look first</a></li>
            <li><a className="hover:underline" href="#checkout">Checkout customisation and its limits</a></li>
            <li><a className="hover:underline" href="#collection">Collection + search pages</a></li>
            <li><a className="hover:underline" href="#apps">Apps are where things break</a></li>
            <li><a className="hover:underline" href="#scanning">Scanning at scale — catalog-wide</a></li>
            <li><a className="hover:underline" href="#statement">Accessibility statement placement</a></li>
          </ol>
        </nav>

        <section id="theme" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Pick (or audit) an accessible theme
          </h2>
          <p className="mt-3 text-slate-700">
            Shopify&apos;s own themes (Dawn, Craft, Sense, Studio) are built with accessibility in mind, and Theme Store themes must average a Lighthouse accessibility score of at least 90 on product, collection and home pages. That is not full WCAG conformance, so scan whichever theme you use.
          </p>
          <p className="mt-3 text-slate-700">
            Before buying a paid theme, scan the live preview. A clean automated scan of the demo store means less to fix later. Don&apos;t trust the theme
            marketing page that says &quot;WCAG compliant&quot; — run axe-core against it.
          </p>
        </section>

        <section id="product-pages" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Product pages — where to look first
          </h2>
          <p className="mt-3 text-slate-700">
            Product templates repeat across the catalogue, so one defect shows up on many pages. Violations to look for:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Product images without alt text.</strong> Shopify&apos;s admin has an alt text field for product media but does not make you fill it in — so it&apos;s easy to
              accumulate thousands over time. Train your ops / content team to alt-text
              every uploaded image.
            </li>
            <li>
              <strong>Variant selectors that don&apos;t announce state.</strong> Colour
              swatches and size pickers often use <code>&lt;div&gt;</code> with click
              handlers and no <code>role=&quot;radio&quot;</code> / <code>aria-checked</code>. Screen
              readers can&apos;t tell which option is selected.
            </li>
            <li>
              <strong>Low-contrast &quot;SALE&quot; / &quot;SOLD OUT&quot; badges</strong>{" "}
              on top of product photos. Contrast requirements apply to overlaid text too.
            </li>
            <li>
              <strong>Image zoom / lightbox galleries</strong> with no keyboard
              close, no focus trap, no alt text on zoomed images.
            </li>
            <li>
              <strong>&quot;Add to cart&quot; confirmation messages</strong> that only
              appear as a toast — no ARIA live region means screen-reader users
              don&apos;t know the action succeeded.
            </li>
          </ul>
        </section>

        <section id="checkout" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Checkout customisation and its limits
          </h2>
          <p className="mt-3 text-slate-700">
            Shopify&apos;s hosted Checkout (Checkout Extensibility) is maintained by Shopify, which publishes an accessibility conformance report for it. If you&apos;re on Basic / Grow / Advanced you inherit that work, but the March 2026 report still lists several WCAG criteria as only partially supported.
          </p>
          <p className="mt-3 text-slate-700">
            <strong>Risk points:</strong>
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>
              <strong>Checkout UI extensions</strong> you or a partner app install — these
              are your responsibility. Each extension&apos;s UI should be audited
              individually.
            </li>
            <li>
              <strong>Legacy checkout.liquid</strong> — Shopify no longer supports it for the information, shipping and payment steps, and sunset it on the Thank you and Order status pages on 28 August 2025. Move any remaining customisations to Checkout Extensibility.
            </li>
            <li>
              <strong>Post-purchase upsell apps</strong> (ReCharge, Bold Upsell, etc.) —
              check each for ARIA and keyboard support before install.
            </li>
          </ul>
        </section>

        <section id="collection" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Collection + search pages
          </h2>
          <p className="mt-3 text-slate-700">
            The category / collection pages are typically auto-generated from the theme
            template. Common failures:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Product tiles without a visible focus state when tabbed.</li>
            <li>Infinite-scroll pagination without ARIA announcement when new items load.</li>
            <li>Faceted filter UIs (price slider, size filters) not keyboard-operable.</li>
            <li>&quot;Quick view&quot; modals that don&apos;t trap focus.</li>
            <li>Empty-state messages not announced via live region.</li>
          </ul>
        </section>

        <section id="apps" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Apps are where things break
          </h2>
          <p className="mt-3 text-slate-700">
            Every app that injects UI into your storefront — reviews widgets, loyalty
            popups, size-guide modals, chat widgets, and (ironically) accessibility
            overlays — is a separate failure surface. Before installing:
          </p>
          <ol className="mt-3 list-decimal space-y-2 ps-6 text-slate-700">
            <li>Install on a development theme.</li>
            <li>Run axe-core against a page the app modifies.</li>
            <li>If violations appear, ask the app vendor if they&apos;re WCAG compliant; if they say &quot;we use an overlay&quot;, that&apos;s a red flag — not a solution.</li>
            <li>Budget remediation time if you&apos;re going to keep the app anyway.</li>
          </ol>
          <p className="mt-3 text-slate-700">
            Specifically: <strong>do not install accessibility overlay apps</strong>{" "}
            (accessiBe Shopify, UserWay Shopify, EqualWeb Shopify). See{" "}
            <Link href="/why-not-overlay" className="underline">
              Why accessibility overlay widgets don&apos;t work
            </Link>
            .
          </p>
        </section>

        <section id="scanning" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Scanning at scale — catalog-wide
          </h2>
          <p className="mt-3 text-slate-700">
            Automated scans do not catch everything (Deque&apos;s study put coverage at 57% of issues by volume). For a store with thousands of product pages, you need to sample
            intelligently:
          </p>
          <ul className="mt-3 list-disc space-y-2 ps-6 text-slate-700">
            <li>Scan one product from each theme template variant (simple product, with-variants, bundle, subscription).</li>
            <li>Scan one collection page, one search results page, one empty search result.</li>
            <li>Scan the cart, mini-cart drawer, and each checkout extension.</li>
            <li>Scan the account area (login, register, order history).</li>
          </ul>
          <p className="mt-3 text-slate-700">
            Once the theme passes across those ~15 representative pages, the rest of the
            catalog tends to inherit the fixes. Add axle to the theme repo&apos;s CI (if
            you manage it via a Git-linked theme workflow) so any template change
            that regresses accessibility fails before ship.
          </p>
        </section>

        <section id="statement" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Accessibility statement placement
          </h2>
          <p className="mt-3 text-slate-700">
            Shopify stores typically publish an accessibility statement as a Page (under
            Online Store → Pages) and link to it from the footer. Hebrew / EU-language
            versions can be added as locale-specific Page copies.
          </p>
          <p className="mt-3 text-slate-700">
            For EAA compliance with multiple EU markets, check what each country
            requires (Germany, for example, requires naming the market surveillance
            authority). axle&apos;s{" "}
            <Link href="/statement" className="underline">
              statement generator
            </Link>{" "}
            produces Hebrew only, for Israeli stores..
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci"
              target="_blank"
              rel="noopener"
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Scan your store free →
            </a>
            <Link
              href="/statement"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Hebrew statement generator
            </Link>
            <Link
              href="/why-not-overlay"
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Why overlays don&apos;t work
            </Link>
          </div>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500">
          <p>
            Updated: 21 April 2026. Covers Shopify themes on Online Store 2.0 (OS 2.0).
            Pre-OS-2.0 themes follow broadly similar patterns but section / block
            structure differs.{" "}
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
