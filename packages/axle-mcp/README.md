# axle-mcp

> WCAG 2.2 AA / ADA / EAA accessibility scanner as an **MCP (Model Context Protocol) server**. Lets Claude Desktop, Cursor, Cline, Continue, and any MCP-compatible agent scan websites for accessibility violations.

Same engine ([axe-core 4.11](https://github.com/dequelabs/axe-core)) and same persistence layer that powers the [axle GitHub Action](https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci) and the [hosted scanner](https://axlescan.com).

## What this gives your agent

Two tools:

| Tool | What it does |
|---|---|
| `scan_url` | Runs axe-core 4.11 against a public URL in headless Chromium and returns violations sorted by severity, plus, for public pages, a shareable report link at `/r/<id>` (kept 30 days). |
| `explain_violation` | Given an axe-core rule ID (e.g. `color-contrast`), returns a link to the Deque University page for that rule. |

## Install

```bash
npm install -g axle-mcp
```

Or use without installing — `npx axle-mcp` works in MCP `command` configs.

## Configure

### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "axle": {
      "command": "npx",
      "args": ["-y", "axle-mcp"]
    }
  }
}
```

Restart Claude Desktop. You should see a 🔨 icon in the message composer; click it and `axle.scan_url` will be available.

### Cursor

Settings → Features → Model Context Protocol → Add server:

```
Command: npx -y axle-mcp
```

### Cline (VS Code extension)

Settings → MCP Servers → Add:

```json
{
  "axle": {
    "command": "npx",
    "args": ["-y", "axle-mcp"]
  }
}
```

### Continue.dev

In `~/.continue/config.json`:

```json
{
  "mcpServers": {
    "axle": {
      "command": "npx",
      "args": ["-y", "axle-mcp"]
    }
  }
}
```

## Usage examples

In any MCP-connected chat, just ask:

> Is `https://example.com` ADA compliant?

> Scan `https://your-site.com/pricing` for WCAG 2.2 AA violations.

> Audit my staging site at `https://staging.acme.com` and explain the top 3 issues.

The agent will call `scan_url`, get the structured violation report, summarize by severity, and link to the `/r/<id>` report.

## Limits and API keys

No API key is needed. The hosted scanner limits calls without a paid key per IP address per day. If you have a paid-plan key (<https://axlescan.com/pricing>), add it to the env to lift that limit:

```json
{
  "mcpServers": {
    "axle": {
      "command": "npx",
      "args": ["-y", "axle-mcp"],
      "env": {
        "AXLE_API_KEY": "axle_live_..."
      }
    }
  }
}
```

## Privacy & data flow

When the agent calls `scan_url`, the URL you pass is sent to `https://axlescan.com/api/scan`. The axle hosted scanner loads that URL in headless Chromium and runs axe-core 4.11 against it. The scan result (violations, passes, the page title) is stored for 30 days under a public `/r/<id>` link so you can share it. Anyone who has the link can open it. Calls are counted per IP address for rate limiting.

If you don't want a stored report, scan locally with the [axle CLI](https://www.npmjs.com/package/axle-cli) instead. It scans on your machine and sends only an anonymous usage ping, which `AXLE_NO_TELEMETRY=1` turns off.

## Why use axle vs the existing axe-core MCP servers?

- **Same engine as the GitHub Action** (axe-core), though results can differ with the environment and the state of the page.
- **Shareable report links** — `/r/<id>` is a public report you can paste into a ticket. It is deleted after 30 days and is not a certificate.
- **No local Chromium** — runs against the hosted scanner, so it works even when you don't have Playwright / Chromium installed.
- **Local-first option** — if you _do_ want fully local scanning, swap to [`axle-cli`](https://www.npmjs.com/package/axle-cli) (same project, same engine).

## Honest scope

In Deque's 2021 study, automated testing with axe-core (which this server runs) caught about **57% of accessibility issues by volume**. The rest requires manual review by a qualified human auditor. Treat the output as a high-recall first pass, not a conformance certificate.

## License

MIT
