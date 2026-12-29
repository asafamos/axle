# axle — Slack App

Run accessibility scans from any Slack channel. Drop:

```
/axle scan https://example.com
```

into a channel and axle posts the WCAG 2.1 / 2.2 AA violations grouped by severity, plus a shareable report link at `/r/<id>`.

## Install

There are two paths.

### Path A — install the hosted app (recommended)

Once the Slack-listed version is live, click **Add to Slack** at <https://axlescan.com/slack>. Authorize against your workspace. Done.

(That listing is not available yet.)

### Path B — self-host

If you'd rather run your own Slack App instance (e.g. for enterprise-mode deployments or single-tenant data residency):

1. Open <https://api.slack.com/apps> → **Create New App** → **From an app manifest**.
2. Pick your workspace.
3. Paste the contents of `packages/axle-slack/manifest.yaml` into the manifest field.
4. Review and create. Slack will generate the OAuth credentials.
5. Set environment variables on your deployment:

   ```bash
   SLACK_SIGNING_SECRET=<from "Basic Information" tab>
   SLACK_CLIENT_ID=<from "Basic Information" tab>
   SLACK_CLIENT_SECRET=<from "Basic Information" tab>
   ```

6. Update the `url:` fields in the manifest to point at your deployment (e.g. `https://your-axle.example.com/api/slack/command` and `https://your-axle.example.com/api/slack/oauth`).
7. In the Slack App admin **Install App** tab, click **Install to Workspace** and authorize.

## What axle requests

| Scope | Why |
|---|---|
| `commands` | Register the `/axle` slash command |
| `chat:write` | Post scan results back to the channel |
| `chat:write.public` | Post in channels axle hasn't been invited to (so a one-off `/axle scan` works without an admin step) |

axle does **not** request `channels:history`, `users:read`, or anything that would let it read messages or DMs. When you run the command, Slack sends axle the text you typed plus workspace, channel and user identifiers. Installing stores the workspace ID and name, a bot token and the installer's user ID.

## Data flow

```
You: /axle scan https://example.com   (in #design or any channel)
   ↓ POST https://axlescan.com/api/slack/command
   ↓ axle responds with ephemeral "scanning..." within 3s (Slack timeout)
   ↓ async: axle launches headless Chromium, runs axe-core 4.11
   ↓ when scan completes, axle POSTs the result back via response_url
   ↓ block-kit message in channel: severity summary + top 3 violations
       + button "Full report at /r/<id>"
```

Scan results are persisted at `/r/<id>` for 30 days. The command is free today; limits may apply.

## Pricing

The Slack command is not billed separately. See <https://axlescan.com/pricing>.

## Honest scope

In Deque's 2021 study, automated testing with axe caught about 57% of accessibility issues by volume. Manual review by a human auditor is still recommended for full conformance. The Slack App is a high-recall first-pass scanner, not a certificate.
