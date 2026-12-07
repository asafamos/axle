import { NextResponse } from "next/server";

/**
 * /llms.txt — emerging standard for LLM-based search engines (ChatGPT,
 * Claude, Perplexity, etc.) to discover and summarise what a site is about.
 * See https://llmstxt.org for the spec. It's like sitemap.xml but written
 * for models, not for crawlers.
 *
 * Keep it concise: a one-line "what this is" plus a curated list of
 * high-signal URLs the model should read first if it wants to understand
 * axle. Don't dump the whole sitemap — rank by usefulness to a caller
 * trying to answer "what is axle and who is it for".
 */
export const runtime = "edge";

export function GET() {
  const body = `# axle

> axle is an accessibility toolkit for two audiences. (1) WordPress and no-code site owners install a free WordPress.org plugin ("AsafAmos WCAG Accessibility Checker") that scans for WCAG 2.1/2.2 AA and ADA issues using axe-core 4.11 privately in the browser, and can optionally subscribe to the Site plan ($19/mo) for AI-generated, code-level fixes for one site — no Anthropic key required; the owner or a developer applies the fixes. (2) Developer teams use the GitHub Action / CLI to scan every pull request and keep the scan reports, with optional Claude-generated fix suggestions (using their own Anthropic key), plus a Hebrew accessibility statement generator for Israeli תקנה 35. axle is explicitly NOT an accessibility overlay widget — overlays don't fix the underlying HTML, and the FTC required the vendor accessiBe to pay $1M in 2025 over deceptive claims.

## For WordPress & no-code site owners (start here)

- [Free WordPress plugin](https://wordpress.org/plugins/asafamos-accessibility-scanner/): "AsafAmos WCAG Accessibility Checker" on WordPress.org — free, unlimited scans with axe-core 4.11, runs in wp-admin, scan data stays on your server unless you use the optional AI fixes or the optional daily scan, no overlay.
- [WordPress accessibility guide](https://axlescan.com/wordpress-accessibility): how to make a WordPress site accessible — scan free, fix the source, no overlay widget
- [WooCommerce accessibility](https://axlescan.com/woocommerce-accessibility): product, cart, and checkout WCAG/ADA fixes for online stores
- [WordPress ADA compliance](https://axlescan.com/wordpress-ada-compliance): the standard (WCAG 2.1 AA), the 3-step path, and demand-letter response
- Site plan ($19/mo): hosted AI fixes for one site — a WordPress owner pastes an API key into the plugin and can request a suggested code change for a violation, which the owner or a developer applies. No Anthropic key needed.

## Core product pages

- [Homepage](https://axlescan.com/): what axle is, live scan form, pricing tiers (Open / Team / Business)
- [Pricing](https://axlescan.com/pricing): Open (free, 1 repo, BYO key), Site ($19/mo, hosted AI fixes for one website — ideal for WordPress owners), Team ($49/mo, up to 10 repos), Business ($299/mo, unlimited repos + priority email support)
- [Hebrew statement generator](https://axlescan.com/statement): free, runs locally in the browser, drafts a statement for Israeli תקנה 35
- [FAQ](https://axlescan.com/faq): compliance scope, pricing, deployment, privacy, AI fixes
- [Guides hub](https://axlescan.com/guides): all regional + stack guides in one index
- [Changelog](https://axlescan.com/changelog): release notes

## Regional compliance guides

- [EAA 2025 (EU-wide)](https://axlescan.com/guides/eaa-2025): scope, penalties, compliance process
- [BFSG (Germany)](https://axlescan.com/guides/eaa-germany): German transposition, fines to €100K, joint market surveillance authority (MLBF)
- [EAA in France (French)](https://axlescan.com/guides/eaa-france): French transposition, up to €7,500 per offence for companies, where RGAA applies
- [Legge Stanca (Italy, Italian)](https://axlescan.com/guides/eaa-italy): Italian transposition, €5,000 to €40,000, AgID
- [Ley 11/2023 (Spain, Spanish)](https://axlescan.com/guides/eaa-spain): Spanish transposition, sector penalties with a €1M fallback maximum, regional authorities
- [S.I. 636/2023 (Ireland)](https://axlescan.com/guides/eaa-ireland): Irish transposition, up to €60K on indictment, officer liability, sector authorities
- [Implementatiewet (Netherlands)](https://axlescan.com/guides/eaa-netherlands): Dutch transposition, ACM, up to €900,000 or 1% of turnover
- [Law of 5 November 2023 (Belgium)](https://axlescan.com/guides/eaa-belgium): Belgian Law of 5 November 2023 for e-commerce and banking, up to €80K or 4% of turnover
- [Barrierefreiheitsgesetz (Austria)](https://axlescan.com/guides/eaa-austria): Austrian transposition, Sozialministeriumservice, up to €80K (€50K for SMEs)
- [Tillgänglighetslagen (Sweden)](https://axlescan.com/guides/eaa-sweden): Swedish transposition, PTS, 10 MSEK maximum sanktionsavgift
- [Decreto-Lei 82/2022 (Portugal)](https://axlescan.com/guides/eaa-portugal): Portuguese transposition, sector supervision, company fines to €44,891.81
- [Ustawa o dostępności (Poland)](https://axlescan.com/guides/eaa-poland): Polish transposition, PFRON and sector authorities, fines to ten times the average monthly wage
- [Lov om tilgængelighed (Denmark)](https://axlescan.com/guides/eaa-denmark): Danish transposition, Erhvervsstyrelsen, no fine amount set in the Act
- [תקנה 35 (Israel, Hebrew)](https://axlescan.com/he/takana-35): Israeli regulation 35, what to check, statement requirements
- [בדיקת נגישות לאתר וורדפרס (Hebrew)](https://axlescan.com/he/nagishut-wordpress): how to check and fix accessibility on a WordPress site, free plugin and typical fixes
- [תוסף נגישות — מה הוא עושה ומה לא (Hebrew)](https://axlescan.com/he/tosef-negishut): what an accessibility toolbar/overlay does and does not fix
- [בדיקת נגישות ידנית (Hebrew)](https://axlescan.com/he/bdikat-negishut-yadanit): a short manual test with keyboard, zoom and a screen reader
- [בדיקת נגישות לאתר (Hebrew free scan)](https://axlescan.com/he/bdikat-negishut): free Hebrew-language WCAG 2.2 AA website accessibility check with axe-core; results shown instantly and emailed in Hebrew
- [מחולל הצהרת נגישות (Hebrew statement generator)](https://axlescan.com/statement): free in-browser draft of an Israeli accessibility statement (regulation 35), for review by legal counsel

## Stack-specific guides

- [Next.js accessibility](https://axlescan.com/guides/nextjs-accessibility): App Router patterns, Image alt, focus management, CI setup
- [React accessibility](https://axlescan.com/guides/react-accessibility): component semantics, useId, focus management, jest-axe + Playwright
- [Vue accessibility](https://axlescan.com/guides/vue-accessibility): Vue 3.5 useId, Nuxt route focus, vitest-axe + Playwright, CI
- [Angular accessibility](https://axlescan.com/guides/angular-accessibility): CDK a11y, Material patterns, reactive forms, cypress-axe, CI
- [Shopify accessibility](https://axlescan.com/guides/shopify-accessibility): theme audit, Checkout Extensibility, catalog-scale scanning
- [WordPress accessibility](https://axlescan.com/guides/wordpress-accessibility): themes, Gutenberg, plugins, local scanning

## Tool comparisons

- [Best WordPress accessibility plugins (honest comparison)](https://axlescan.com/best-wordpress-accessibility-plugins): fair comparison of WordPress accessibility plugins — scanners that fix the source (Equalize Digital Accessibility Checker, WP Accessibility by Joe Dolan, axle) vs. overlay widgets (UserWay, accessiBe). axle's free plugin scans with axe-core; its $19/mo Site plan generates the code-level fix per violation.
- [axle vs accessiBe](https://axlescan.com/alternatives/accessibe): the $1M FTC settlement, overlay vs source-level fixes
- [axle vs UserWay](https://axlescan.com/alternatives/userway): widget alternative
- [axle vs AudioEye](https://axlescan.com/alternatives/audioeye): source-first instead of hybrid overlay
- [Why accessibility overlays don't work](https://axlescan.com/why-not-overlay): FTC settlement, research with blind and low-vision users, what to do instead
- [ADA demand letter — first 48 hours](https://axlescan.com/ada-demand-letter): engineering-side playbook for US businesses hit with a Title III website-accessibility demand letter

## Reference

- [WCAG 2.2 AA checklist](https://axlescan.com/checklist/wcag-2-2-aa): all 55 Level A + AA success criteria, print-ready, CC-BY
- [Web accessibility audit guide](https://axlescan.com/web-accessibility-audit): scope, cost ranges, VPAT, how automated pre-scans save audit time

## Distribution

- [GitHub Action](https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci): v1.1.1, composite action
- [npm: axle-cli](https://www.npmjs.com/package/axle-cli)
- [npm: axle-netlify-plugin](https://www.npmjs.com/package/axle-netlify-plugin)
- [npm: axle-cloudflare-plugin](https://www.npmjs.com/package/axle-cloudflare-plugin)
- [npm: axle-vercel-plugin](https://www.npmjs.com/package/axle-vercel-plugin)
- [Source](https://github.com/asafamos/axle): public monorepo; the npm packages under packages/ are MIT

## Legal

- [Terms of service](https://axlescan.com/terms)
- [Privacy policy](https://axlescan.com/privacy)

## Contact

Questions: info@axlescan.com
`;
  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
