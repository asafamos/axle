---
name: axle-check
description: Verify a change or the live state of axle before saying it works. Use for "תבדוק", "תוודא", "הכל תקין?", "זה עובד?", and after every fix in this repo.
---

# Verify axle

Unit tests and a clean build are necessary, not proof. Past failures that passed both: the WordPress plugin reported "no violations" on every page, and the free-scan report was queued for a person to e-mail by hand, which never happened. Exercise the real path.

## Before a commit
1. `npx tsc --noEmit`
2. `npm test`
3. `npx eslint <changed files>` - some files already have errors on main; add none.
4. `npm run build`
   Steps 1, 2 and 4 skip `packages/**`. A changed package is built and run by itself (`npx tsc -p packages/<name>/tsconfig.json`; VS Code: `npm test` inside it; WordPress: `php -l` and Playground).
5. Changed a page: preview (`preview_start` "a11y-fixer"), look at it, then scan it. Zero violations is the bar, on our own pages above all:
   `AXLE_NO_TELEMETRY=1 npx tsx scripts/ci-scan.ts --url http://localhost:3000/<path> --fail-on none --with-ai-fixes false --json-out <scratchpad>/s.json --markdown-out <scratchpad>/s.md`
   Read `.result.summary`.
6. Changed an API route: call it, including the request that must be refused.

## After a deploy
- `bash scripts/health.sh` (read-only).
- Fetch the changed text or endpoint from https://axlescan.com. HTTP 200 alone proves nothing.
- Package registries: `npm view <pkg> --prefer-online`. Plain `npm view` is stale after a publish.

## Do not
- Create Polar checkouts as a test without need (it pollutes the funnel).
- Send test e-mail to anyone but the owner, or write test data to production without saying so.

## Report
Verified / broken / not checked, in Hebrew, short. "Not checked" is never "fine". Costly to get wrong: give the claim to the `skeptic` agent.

A new trap found while checking goes into this file.
