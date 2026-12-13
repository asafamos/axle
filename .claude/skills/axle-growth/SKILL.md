---
name: axle-growth
description: Traffic, users, leads and revenue of axle, with one next action. Use for "מה מצב התנועה", "לקוחות", "הכנסות", "שיווק", "הפצה", "מה אפשר לשפר כדי שיקנו".
---

# Growth check

The last diagnosis put the gap in distribution, but core paths have broken silently before, so try the path you are measuring. Start from `project_funnel_diagnosis.md` in memory (baselines and what was already tried).

## Numbers
- Production counters, leads and Polar orders: the recipe in `reference_axle_prod_access_limits.md`. Filter Polar by the axle product ids. Delete any pulled env file afterwards.
- Search Console: Claude in Chrome, read only.
- VS Code installs and WordPress version: `bash scripts/health.sh`.
- npm downloads include mirrors and CI; do not read them as users.

## Reading them
- Report people, not bots. Separate the owner's own tests from real users.
- Under about 30 events a change is noise.
- Lead with paid and installs, not page views.

## Acting
- Name the leaking step, one action, how to measure it, when to look again.
- Drafts start from `marketing/outreach-kit-he.md`. Run `axle-truth-audit` on them. The owner publishes and sends; no Facebook.
- Never write to a lead who did not tick consent.

Append the new numbers and the next check date to memory.
