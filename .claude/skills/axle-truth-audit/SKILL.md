---
name: axle-truth-audit
description: Check that everything axle publishes is accurate and lawful. Use for "מדויק", "חוקי", "תבדוק את מה שכתוב", before a campaign, and after changing or removing a feature, plan or price.
---

# Truth audit

A claim is false until the code or a primary source shows it. Much early content was written from memory, including a study that did not exist.

## Surfaces (the same claim lives in many)
`app/**` pages incl. `/he/*`; JSON-LD in `app/layout.tsx`; `app/llms.txt`; OpenGraph images; `app/openapi.yaml/route.ts`; e-mail texts in `lib/billing/email.ts`; `packages/*` READMEs, descriptions and UI strings; WordPress `readme.txt`; the `axle-action` repo; `content/`, `marketing/`, `DISTRIBUTION.md`; third-party listings.

## Product facts (check the code before relying on them)
- One paid plan: Site, $19/month or $190/year, sold for one website (a term of sale; the code does not enforce it).
- Statement generator: Hebrew only. A draft, not a certificate.
- Free web scan: one page. On-page scan 3 a day per IP; the e-mailed report 5 a day per address and 10 per IP. Keyless calls from editors, MCP and the API: 50 a day per IP. Free hosted AI fixes: 3 a day per IP.
- The GitHub Action and CLI use the user's own Anthropic key and do not read an axle key.
- The badge names a target; it reads no scan data.
- Not built: SSO, audit log, dashboard, trend history, alerts, tamper-evident statements.
- Unreleased: the Action's create-issues (only in the stale `packages/axle-action`, absent from `asafamos/axle-action@v1`).
- Report e-mails carry no paid offer. Any message that offers the paid plan needs the ticked consent, "פרסומת" in the subject and a way to opt out (Israeli anti-spam law, section 30A).

## Method
1. List claims: features, numbers, prices, comparisons, law, promises.
2. For many files use the `axle-claim-checker` agent.
3. Correct or remove; prefer removing to softening. Figures and law: open the official source now.
4. Search every surface for the same wording with line breaks and tags collapsed: a sentence split over two lines escaped a plain grep. Compare prices with Polar, not only with the pages.
5. Report: what changed; promises only the owner can keep; questions for a lawyer. This is not legal advice.

Update the facts above when the product changes.
