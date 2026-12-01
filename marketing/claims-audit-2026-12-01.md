# Marketing claims vs. what the code does — audit of 2026-12-01

Method: every feature claim on /pricing, the home page, /lawyers, /compare, /certified and /partners was
checked against the repository (app/, lib/, packages/axle-action, packages/axle-mcp) and against the
live site. "Not found" means no implementing code or data store exists in the repo; it is not proof that
nothing is done by hand. The audit itself changed nothing; the fixes below were made the same day (see Resolution).

## A. Sold on a paid plan, but no implementing code (highest risk)

Team looks purchasable today: `POLAR_PRODUCT_ID_TEAM` is configured in production. Business could not be
checked (sensitive variable). Anyone paying $49 for Team is promised the following.

| Claim | Where | What exists |
|---|---|---|
| Trend history across scans | /pricing Team; CLI upsell text | Nothing stores per-site scan history. Shared results (/r/<id>) are kept 30 days. |
| Nightly production monitoring + Slack alerts; alert on regressions; compliance score across a portfolio | Home page (feature + Team card) | Nightly runs only exist as a workflow template the customer adds to their own repo. No alerting, no portfolio view. |
| Hosted AI fixes ~500/month (Team), ~5,000/month (Business), pauses at budget, top-ups | /pricing | `/api/fix`: any active key is unlimited. No budget, no pause, no top-up. (Describes a limit that does not exist; also a cost exposure for you.) |
| Multi-language statement pack (EN/HE/DE/FR/IT/ES), full EU pack (12 languages) | /pricing Team + Business; home Business card; /compare | Only `lib/statement/hebrew-template.ts` exists. The home page itself says FR/DE/ES/IT are "coming". |
| "Hebrew + EN statement generator" on Open and Site | /pricing | Only a Hebrew template was found. |
| SSO + private audit log, compliance officer dashboard, priority fix queue, per-org access control | Home Business card; /pricing Business | Nothing in code (no SSO/SAML/OIDC, no audit log, no dashboard). |
| SLA: 24h response, 99.5% uptime; priority email + Slack support | /pricing Business | No monitoring/SLA process; this reads as a contractual promise. |
| "Claude opens auto-fix PRs" | Home hero | The Action posts fix suggestions in a PR comment and opens/updates Issues. It never opens a pull request. |
| "EU multilingual statements regenerate from your scan history" | Home hero | Neither multilingual statements nor scan history exist. |
| Up to 10 repos (Team) / unlimited (Business) | /pricing, home | Not enforced anywhere (keys are not tied to repos). Harmless to buyers, but it is a limit that is not real. |

## B. Evidence / legal-grade claims (look at these first)

| Claim | Where | Reality |
|---|---|---|
| "Verified statement URL (tamper-evident, timestamped)"; footer "Tamper-evident record" | /pricing Team; /s/<id> pages | A JSON record in our own Redis with `createdAt`. No hash, signature or third-party timestamp. |
| "Public verified scan URLs at /r/<id> — third-party-timestamped, tamper-evident" | /lawyers | Stored in our Redis, deleted after 30 days, nobody else timestamps it. Cannot serve as evidence. |
| "The scan history is the 'ongoing compliance monitoring' a consent decree asks for"; "show the court the defendant stayed at zero serious violations" | /lawyers | No scan history exists (see A). |
| "Audit trail for lawyers: every scan, every fix, every approval — timestamped and exportable" | Home | Scans kept 30 days; no approval step; no audit log. CI artifacts exist only inside the customer's own GitHub runs. |
| "Multiple federal courts have rejected overlay-widget defenses" | /lawyers | Unsourced. |
| 30% recurring paid to law firms that recommend axle in settlements / consent decrees | /lawyers, /partners | Referral fees for naming a vendor in a court order raise conflict-of-interest/ethics issues for the lawyers and for you. Strongly consider removing. |
| axle "Certified" directory: "submission is free, verification is automated, listing is permanent" | /certified | No submission route, no verification code, zero listings. The word "Certified" also sits badly with "does not issue compliance certificates" in the footer and FAQ. |

## C. Infrastructure / policy promises you must be able to keep

- "Zero-retention pass-through" to Anthropic (/pricing FAQ). The standard API is not zero-retention unless
  you have a zero-data-retention agreement; the privacy policy only says "no-training by default".
- "Hosted on Vercel + Upstash Redis (Frankfurt / Dublin regions)" (/pricing FAQ). No region is set in
  `vercel.json`; Vercel's default function region is US East unless the project setting says otherwise.
  Upstash region could not be determined from here.
- "DPA available on request" — do you have one?
- Affiliate program: "30% recurring ... monthly payouts via Stripe Connect or Wise ... no clawback after
  90 days" (/partners). Billing runs on Polar; no payout mechanism exists in the repo.
- "14-day money-back guarantee on every paid plan" — fine if you will honour it (Polar refunds are manual).

## D. Statistics and puffery without a source

- "Fines up to €1M per violation" (home, EAA) — penalties are set per member state, not one figure.
- "4,000+ web-accessibility lawsuits per year. Average settlement: $50K" (home) — no source shown.
- "$49 buys you back ~12 hours of remediation work per scan" (home) — no basis shown.
- "The same engine plaintiff-firm scanners use" (/pricing) — unverifiable.
- "MCP server unlimited rate-limit" (home Team card) — no server-side rate limit was found, so it is
  unverifiable either way.

## E. Minor

- The GitHub Action's issue footer links to the old host axle-iota.vercel.app (redirects, works).
- /case-studies still says "axle is 30 days old".

## F. Verified true (no action)

Sticky PR comment (marker-based update), JSON + markdown report artifact, de-duplicated GitHub Issues,
public compliance badge, shareable /r/<id> with OG image and 30-day TTL, 3 free AI fixes per IP per day,
unlimited AI fixes for an active subscriber key, the Site plan and its WordPress-plugin AI fix (working
since 1.3.1), MCP server, npm CLI, VS Code extension, Slack command (beta), Hebrew statement generator.

## Suggested order

1. Decide for Team/Business: remove the unbuilt bullets, or stop selling those tiers until they exist.
2. Remove or reword section B (evidence claims, "tamper-evident", "Certified", law-firm referral fees).
3. Confirm or remove section C promises (SLA, zero retention, regions, payouts).
4. Add sources or soften section D.

## Resolution (2026-12-01)

All of A, B, C and D were reworded or removed in one commit: pricing, home page, structured data (JSON-LD),
FAQ, docs, /compare, /why-axle, /lawyers (evidence claims and the law-firm referral fees removed),
/certified (now a small curated list, noindex, not a certification, out of the sitemap), /partners
(manual tracking and payouts, no dashboard), /s/<id> footer (publication date instead of "tamper-evident"),
the privacy policy (US East hosting), the scan-limit messages (3/day) and the CLI upsell text.
Unbuilt features now say "on the roadmap, not built yet". A changelog entry records the correction.

Found while fixing, also fixed: `/api/scan` skipped the free rate limit for ANY `Authorization: Bearer ...`
value; it now requires a real, active key. Vercel functions run in iad1 (US East), not Frankfurt/Dublin, so
the "EU processing" claim was replaced by the actual region.

Still yours to decide: whether to build Team/Business features or keep the tiers as they now read; whether
the 14-day refund and the partner payouts are promises you will keep; the unsourced lawsuit statistics
(/why-axle, /ada-demand-letter) and competitor statements on /alternatives/*; the old CLI package (1.0.4
on npm) still prints "trend history" until the next release (source already fixed).
