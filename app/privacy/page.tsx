import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What axle collects, how long we keep it, and what we never do with it.",
  // Without this the page inherits the root layout's canonical (the home page).
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="prose prose-slate mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Legal
        </p>
        <h1>Privacy policy</h1>
        <p className="text-sm text-slate-500">
          Last updated: 7 December 2026
        </p>

        <h2>Plain-English summary</h2>
        <ul>
          <li>
            We scan URLs you ask us to scan and return the results. We do not
            store the scanned pages or screenshots, and we do not track your
            site&apos;s visitors. When a scan runs on our servers, its result
            (the rules that failed and the HTML of the affected elements, not
            the whole page) is kept for 30 days behind an unguessable link so
            you can share it.
          </li>
          <li>
            If you give us your email to receive a scan report, we store the
            address, the URL you scanned and when you asked, and we use them to
            send you that report. We write to you about anything else only if
            you ticked the box that says we may.
          </li>
          <li>
            We count usage events (scans, page views, CLI pings) without any
            personal identifiers — a rough source tag such as{" "}
            <code>axle-cli</code> or <code>axle-wordpress</code> and, for visits to
            our own site, the page path, campaign tags and referring hostname.
          </li>
          <li>
            If you subscribe to a paid plan, we store your email, the hash of
            your API key (plus a readable copy for up to about three days, so it
            can be delivered), and your subscription status so we can issue keys
            and grant access. Payments are processed by Polar; we never see your
            card details.
          </li>
          <li>
            If you publish an accessibility statement, its contents
            (organization name, coordinator details, etc. that <em>you</em>{" "}
            entered in the generator) are stored and rendered publicly at{" "}
            <code>/s/&lt;id&gt;</code>. That is the point of publishing.
          </li>
        </ul>

        <h2>What we collect</h2>
        <h3>Scan data</h3>
        <p>
          When a scan runs on our servers (for example from the web form, or
          from an integration that uses the hosted scanner), we fetch the URL
          with a headless browser, run axe-core against it, and return the
          result. We do not store the page&apos;s full HTML or screenshots.
        </p>
        <p>
          For scans of public addresses we do keep the result for 30 days so it
          can be shared: the address, the time, the counts, and for each failed
          rule its description plus the HTML snippet, selector and failure note
          of each affected element. It can be opened only through a long random
          link (<code>/r/&lt;id&gt;</code>) and is deleted automatically after
          30 days. Addresses on private networks (such as <code>localhost</code>)
          are never stored. Scans started from the email form on the free-scan
          pages are not kept.
        </p>

        <h3>Email you give us for a report</h3>
        <p>
          When you enter your email on the free-scan pages (including the Hebrew
          one) or in the box under a scan result, we store your email address,
          the URL you scanned (and, for the box under a result, the counts found
          in it), the date, which page you used and, for that box, your
          browser&apos;s user-agent text. We use this to email you the report.
        </p>
        <p>
          If you tick the box saying you would like to hear from us about the
          results, including offers for our paid service, we record that and
          when, and we may email you about it; if you do not tick it, we do not.
          You can withdraw at any time by replying to any of our emails or
          writing to{" "}
          <a className="underline" href="mailto:info@axlescan.com">
            info@axlescan.com
          </a>
          . We keep these records until you ask us to delete them. We also keep
          short-lived counters (about a day) that limit how many reports one
          address or network can request.
        </p>

        <h3>Anonymous usage metrics</h3>
        <p>
          We count per-day and per-all-time:
        </p>
        <ul>
          <li>Total scans</li>
          <li>Total scans grouped by source (<code>web</code>, <code>axle-cli</code>, <code>axle-action</code>, <code>axle-netlify</code>, <code>axle-cloudflare</code>, <code>axle-vercel</code>, <code>axle-wordpress</code>, etc.)</li>
          <li>Total page views on the hosted site and the published statement pages</li>
          <li>For visits to our own site: the page path, campaign (utm) tags, the referring site&apos;s hostname and whether the visit looked automated</li>
          <li>Per-IP daily counts of web-form scans, free AI fixes and report requests, for rate limiting only — they expire within about 36 hours</li>
        </ul>
        <p>
          None of this is tied to a named individual. We do not set any
          third-party analytics cookies. If you save an API key on{" "}
          <code>/account</code> it is kept in a first-party cookie for up to a
          year, and your browser&apos;s session storage remembers the campaign tag
          you arrived with. The CLI sends one anonymous ping per
          scan (<code>{"{source: 'axle-cli', event: 'scan_complete'}"}</code>) which you
          can disable with <code>AXLE_NO_TELEMETRY=1</code>.
        </p>

        <h3>Account / billing data (paid plans only)</h3>
        <p>
          If you subscribe to a paid plan (Site, Team or Business):
        </p>
        <ul>
          <li>Your email (captured by Polar at checkout and forwarded to us)</li>
          <li>Your Polar customer ID and subscription ID</li>
          <li>The SHA-256 hash of your axle API key. A readable copy is also kept for up to about three days so the key can be delivered, and is emailed to us if delivery fails</li>
          <li>Your plan name and subscription status</li>
        </ul>
        <p>
          Card data is held by Polar. We never receive it.
        </p>

        <h3>Slack app installs</h3>
        <p>
          If you install the Slack app, we store the workspace ID and name, the
          bot token, the bot user ID and the installer&apos;s user ID for one
          year.
        </p>

        <h3>Published statement contents</h3>
        <p>
          When you publish from the statement generator,
          everything you filled into the form — organization name, coordinator
          details, adjustments list, reporting channels — is stored and made
          publicly available at <code>/s/&lt;id&gt;</code>. Don&apos;t publish
          anything you wouldn&apos;t want indexed by Google.
        </p>

        <h2>What we never do</h2>
        <ul>
          <li>We do not inject tracking into your site&apos;s pages.</li>
          <li>We do not sell data to third parties.</li>
          <li>We do not use your scan data to train models.</li>
          <li>
            We do not keep the pages you scan: no full page HTML and no
            screenshots.
          </li>
        </ul>

        <h2>Subprocessors</h2>
        <p>We rely on the following infrastructure vendors:</p>
        <ul>
          <li>
            <strong>Vercel</strong> — application hosting. Serves the Next.js app and
            runs the scan workers; the functions run in the US East region
            (Washington, D.C.).
          </li>
          <li>
            <strong>Upstash (Redis)</strong> — keeps aggregated counters, hashed
            API keys (and the short-lived key copy), shared scan results (30
            days), published statements, Slack install data and the email records
            described above.
          </li>
          <li>
            <strong>Polar</strong> — checkout and subscription management for
            paid plans.
          </li>
          <li>
            <strong>Resend</strong> — transactional email: it delivers your API
            key after checkout and the scan reports you ask for.
          </li>
          <li>
            <strong>Anthropic</strong> — when you request a hosted AI fix, the
            violation text and offending HTML snippet are sent to Anthropic
            Claude for diff generation. Anthropic&apos;s API is{" "}
            <a
              className="underline"
              href="https://www.anthropic.com/legal/privacy"
              target="_blank"
              rel="noopener"
            >
              no-training by default
            </a>{" "}
            for API traffic.
          </li>
        </ul>

        <h2>Data retention</h2>
        <ul>
          <li>Per-day scan and view counters: 48 hours.</li>
          <li>Per-day referrer counts: 14 days. Page-path, campaign and automated-visit counts: 100 days.</li>
          <li>All-time counters by source and by referring hostname: indefinite, no personal data.</li>
          <li>Shared scan results (<code>/r/&lt;id&gt;</code>): 30 days.</li>
          <li>
            Email records from the scan forms: until you ask us to delete them.
          </li>
          <li>Report-limit counters: about a day.</li>
          <li>
            API key records: kept until you ask us to delete them (there is no automatic deletion today).
          </li>
          <li>
            Published statements: indefinite, until you ask us to remove them
            by emailing{" "}
            <a className="underline" href="mailto:info@axlescan.com">
              info@axlescan.com
            </a>
            .
          </li>
        </ul>

        <h2>Your rights</h2>
        <p>
          If you are in the EU, UK, Israel, or another jurisdiction with a
          right-to-access / right-to-delete regime, email{" "}
          <a className="underline" href="mailto:info@axlescan.com">
            info@axlescan.com
          </a>
          . We will respond within 30 days. Given the minimal data surface,
          most requests can be handled by simply deleting your API key record,
          your email record and any statements you&apos;ve published.
        </p>

        <h2>Contact</h2>
        <p>
          Privacy-related questions:{" "}
          <a className="underline" href="mailto:info@axlescan.com">
            info@axlescan.com
          </a>
          .
        </p>
      </article>
    </main>
  );
}
