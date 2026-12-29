# axle-cli

Command-line accessibility compliance runner. Scans a URL for WCAG 2.1 / 2.2 AA violations with axe-core and optionally generates surgical code-fix suggestions using Claude Sonnet.

```bash
npx axle-cli scan https://example.com \
  --fail-on serious \
  --with-ai-fixes \
  --markdown-out a11y.md
```

- No signup. Run locally, in CI, on a cron.
- Browser: axle uses the Google Chrome or Microsoft Edge already on your machine. With neither, it tells you the exact one-time command to run (`npx playwright@<version> install chromium`, using the version it prints — a browser installed by a different Playwright version is not found).
- `npx axle-cli scan --help` for all options.
- Works behind any host: localhost, Vercel preview, Netlify preview, production.
- Produces a machine-readable JSON report and a human-readable markdown report.
- Exits non-zero at or above `--fail-on` severity (perfect for CI).

## Why not just use axe-core directly?

axe-core tells you what's wrong. `axle-cli` can also suggest a fix for each violation (with your own Anthropic API key) and writes a markdown report you can paste into a pull request. Same engine underneath, a workflow around it.

## Not a compliance certificate

Remediation assistance only. In Deque's 2021 study, automated testing caught about 57% of accessibility issues by volume. Human review recommended for full conformance.

## Telemetry

At the end of each scan, axle-cli sends a single anonymous ping
(`{ source: "axle-cli", event: "scan_complete" }`) to
[axlescan.com/api/track](https://axlescan.com/api/track)
so we can see how much the CLI is being used. **No URL, no report contents,
no user identifiers.** Disable with `AXLE_NO_TELEMETRY=1`.

---

Learn more: [axlescan.com](https://axlescan.com?utm_source=axle-cli) · [GitHub](https://github.com/asafamos/axle?utm_source=axle-cli)
