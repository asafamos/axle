---
name: axle-release
description: Release a change of axle on any of its channels - site, WordPress plugin, npm, GitHub Action, VS Code. Use for "תעלה", "פוש", "תפרסם", "גרסה חדשה", "עדכון מוצר".
---

# Release axle

Run `axle-check` first. Anything that goes to a third party (WordPress.org, npm, the Action repo, the VS Code Marketplace) needs the owner's yes for that release. Account details are in project memory, not here.

After any release: `bash scripts/health.sh`, then record version and date in memory.

## Site
Push `main`; Vercel deploys. Verify the changed behaviour on https://axlescan.com. User-visible change: add a `/changelog` entry, then check `axle-truth-audit` surfaces for the old wording.

## WordPress plugin (`packages/axle-wordpress`)
- Bump `Version` in the axle.php header, `AXLE_VERSION`, and `Stable tag` in readme.txt; add changelog and upgrade notice. `php -l axle.php`.
- Run a real scan in a real WordPress (Playground) on a page with known violations.
- SVN working copy `~/wporg-axle-svn`: `svn update`, copy files to `trunk/`, `svn add` new ones, `svn cp trunk tags/<ver>`, commit. A 502 is transient.
- Hard rules: no telemetry, no "Axle" in the display name, `Tested up to` = current WordPress.

## npm (`packages/axle-cli`, `axle-mcp`, `axle-netlify`, `axle-cloudflare`, `axle-vercel`, `axle-storybook`)
- Bump the version. axle-cli's `dist` is tracked in git: rebuild it.
- Publishing needs the owner's `npm login` / OTP. One package per directory, stop at the first failure. "cannot publish over" means it is already out.
- The "bin ... was invalid and removed" warning is harmless.
- Verify with `npm view <pkg> --prefer-online`, then run it with an empty cache: `npm_config_cache=$(mktemp -d) npx --yes <pkg> --version`. For some minutes after a publish the version is listed while its file still answers 404, and that 404 gets cached.
- "E404 on PUT" at publish means the npm login expired: `npm login`.

## GitHub Action
The published action is the separate repo `asafamos/axle-action` (users write `asafamos/axle-action@v1`). Clone to the scratchpad, change, test, commit, tag `vX.Y.Z`, move `v1`.
- It runs its own CLI build (`cli/dist` in that repo), not npm `axle-cli`: a CLI fix reaches Action users only if copied there.
- `packages/axle-action` here is a stale draft that cannot run (it calls `cli/dist/ci-scan.js`, and has no `cli/`). It holds the unreleased create-issues mode. Never copy it over the published repo.

## VS Code (`packages/axle-vscode`)
Bump version and CHANGELOG, `npm test`, `npx vsce package --no-dependencies`. Publishing needs the owner's token, or a manual upload of the .vsix on the Marketplace manage page.

A new release trap goes into this file.
