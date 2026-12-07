import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Why axle — when Pa11y is free and axe-core works, what does axle actually do for me?",
  description:
    "The honest case for axle over the free open-source alternatives. Differentiators: Claude-generated fix suggestions in your PR, a Hebrew statement generator (EU languages on the roadmap), an MCP server for Claude / Cursor / Cline. An illustrative cost estimate at the bottom.",
  keywords: [
    "why axle",
    "axle pricing",
    "axle vs free tools",
    "axe-core SaaS vs free",
    "accessibility CI value",
    "EAA compliance ROI",
    "ADA defense tool",
    "axle",
  ],
  openGraph: {
    title: "Why axle — the honest case for paying for accessibility CI",
    description:
      "Three differentiators that aren't in Pa11y / axe-core / Lighthouse. ROI math at the bottom.",
    type: "article",
    locale: "en_US",
  },
  alternates: { canonical: "/why-axle" },
};

export default function WhyAxlePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <article className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          axle · the honest case for paying
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          If <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-2xl text-slate-900">axe-core</code> is free, why pay for axle?
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Fair question. <Link className="underline hover:text-slate-900" href="/compare">The comparison page</Link> tells you Lighthouse CI, the axe-core CLI and Pa11y (with its axe runner) can all run axe-core for $0. The free tier of axle runs the same engine too. Here&apos;s when paying — for axle or any other paid tool — actually pays back.
        </p>

        <hr className="my-10 border-slate-300" />

        <h2 className="text-2xl font-semibold text-slate-900">
          What axle adds on top of the free scanners
        </h2>

        <h3 className="mt-8 text-xl font-bold text-slate-900">
          1. Claude-generated fix suggestions
        </h3>
        <p className="mt-2 text-slate-700">
          Every scanner gives you a list of violations.{" "}
          <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm text-slate-900">color-contrast on 17 elements</code>,{" "}
          <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm text-slate-900">image-alt missing on 23 images</code>,{" "}
          <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm text-slate-900">label not associated with input</code>. Great. Now someone has to fix all of that.
        </p>
        <p className="mt-3 text-slate-700">
          As an illustration, assume <strong>22 minutes</strong> of developer time per fix (our estimate, not a measured benchmark). At 47 violations and $100/hr loaded engineering rate, that&apos;s <strong>$1,720 of engineering work</strong> per scan. The math adds up fast.
        </p>
        <p className="mt-3 text-slate-700">
          axle paid plans give you hosted Claude fix suggestions in the web scan,
          the WordPress plugin and VS Code (in the GitHub Action, AI fixes use your own Anthropic key).
        </p>
        <p className="mt-3 text-sm text-slate-600">
          <strong>Illustration, not a measurement:</strong> assuming remediation takes
          ~22 minutes per violation, a 47-violation scan is ~17 hours of engineering at
          $100/hr = $1,700. Even if Claude&apos;s suggestion saves 30% of
          that, it&apos;s ~$500 in eng cost recovered per scan. Your own
          numbers will differ.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          <em>Honest scope:</em> auto-opening real fix <em>PRs</em> —
          mapping the AI diff back to the source file — is not built yet. See{" "}
          <Link className="underline hover:text-slate-900" href="/roadmap">
            /roadmap
          </Link>{" "}
          for status.
        </p>

        <h3 className="mt-10 text-xl font-bold text-slate-900">
          2. EU multilingual statement pack (EAA 2025){" "}
          <span className="ml-2 align-middle rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
            partial
          </span>
        </h3>
        <p className="mt-2 text-slate-700">
          If you provide a service the EAA covers (e-commerce, consumer banking, e-books and others) to EU consumers and are not a microenterprise (fewer than 10 staff, with turnover or balance sheet of €2M or less), EAA 2025 has been enforceable since 28 June 2025. Penalties are set by each member state. For example, Germany allows fines up to €100,000, France €7,500 per offence (cumulative), Italy €5,000 to €40,000, and Poland up to ten times the average monthly wage (never more than 10% of turnover).
        </p>
        <p className="mt-3 text-slate-700">
          The EAA requires service providers to explain, in their terms and conditions or an equivalent document, how the service meets the accessibility requirements. National rules add to this: Germany, for example, requires naming the market surveillance authority.
        </p>
        <p className="mt-3 text-slate-700">
          A multilingual statement pack (German, French, Italian, Spanish,
          Dutch, Portuguese, Swedish, Polish) with per-country authority details
          is on the roadmap, not built. Today only a Hebrew draft exists (free,
          with no authority or escalation section pre-filled) — see{" "}
          <Link className="underline hover:text-slate-900" href="/roadmap">
            /roadmap
          </Link>
          .
        </p>
        <p className="mt-3 text-sm text-slate-600">
          <strong>Status:</strong> only the Hebrew statement exists today. The EU
          languages are on the roadmap, so do not buy axle for this yet.
        </p>

        <h3 className="mt-10 text-xl font-bold text-slate-900">
          3. MCP server for Claude Desktop / Cursor / Cline
        </h3>
        <p className="mt-2 text-slate-700">
          New surface, shipped May 2026. <Link className="underline hover:text-slate-900" href="/mcp">axle-mcp</Link> is a Model Context Protocol server for WCAG scanning (Deque and others publish MCP servers too). Wire it into any MCP-compatible agent in two lines:
        </p>
        <pre tabIndex={0} className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm leading-relaxed text-slate-100">
{`{
  "mcpServers": {
    "axle": {
      "command": "npx",
      "args": ["-y", "axle-mcp"]
    }
  }
}`}
        </pre>
        <p className="mt-3 text-slate-700">
          Now Claude can scan a URL during code review, get each failing rule with its WCAG tags and documentation link, and suggest a fix — all in chat, no context-switching to a CLI. For teams using Cursor / Claude Desktop as their primary surface, this is one way to get accessibility into the loop without breaking flow.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Setup is a few lines in your MCP config. No API key is needed. The
          3-a-day limit applies to the web scan form; we may add limits to other use.
        </p>

        <hr className="my-12 border-slate-300" />

        <h2 className="text-2xl font-semibold text-slate-900">
          When NOT to pay for axle
        </h2>
        <ul className="mt-3 space-y-2 text-slate-800">
          <li>
            <strong>You ship to one repo, US-only, and don&apos;t need AI-generated fixes.</strong>{" "}
            The free tier covers you. Use it forever. No upsell pressure, no degradation.
          </li>
          <li>
            <strong>You already use axe DevTools Pro and the team budget is there.</strong>{" "}
            Deque&apos;s product is mature; axle isn&apos;t trying to replace it for established enterprise customers. Run both in CI for a month, see what each catches.
          </li>
          <li>
            <strong>You want a managed dashboard with multi-user RBAC, SAML, audit logs.</strong>{" "}
            That&apos;s not what we built. Look at an enterprise accessibility platform.
          </li>
          <li>
            <strong>You believe an overlay widget fixes accessibility.</strong>{" "}
            An overlay script cannot repair your source code. <Link className="underline hover:text-slate-900" href="/why-not-overlay">See the FTC&apos;s accessiBe settlement</Link>.
          </li>
        </ul>

        <hr className="my-12 border-slate-300" />

        <h2 className="text-2xl font-semibold text-slate-900">
          The honest social-proof signal
        </h2>
        <p className="mt-3 text-slate-700">
          axle launched in <strong>April 2026</strong>. As of writing it ships as a GitHub Action, an npm CLI, 3 hosting plugins, a WordPress plugin, a VS Code extension, a Storybook addon, an MCP server and integration recipes. <strong>0 paid customers yet</strong>. We&apos;re telling you that because if you&apos;re looking for &ldquo;1,000 teams trust us,&rdquo; we don&apos;t have that signal yet.
        </p>
        <p className="mt-3 text-slate-700">
          What we do have: the FTC settled against accessiBe for $1M in January 2025; EAA 2025 enforcement kicked in June 2025; UsableNet counted more than 5,000 ADA digital accessibility lawsuits in 2025 (3,195 federal). Other options include overlay widgets that don&apos;t change your source code, manual audits, commercial platforms, and free DIY tools such as Pa11y and the axe-core CLI. axle is aimed at small teams that want fix suggestions in their workflow.
        </p>

        <hr className="my-12 border-slate-300" />

        <div className="rounded-lg border border-slate-300 bg-white p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Try the free tier first</h2>
          <p className="mt-3 text-slate-700">
            One repo, unlimited scans, all the same axe-core 4.11 engine. No account, no credit card. Install the{" "}
            <Link className="underline hover:text-slate-900" href="https://github.com/marketplace/actions/axle-a11y-wcag-accessibility-ci" target="_blank">
              GitHub Action
            </Link>{" "}
            or run a one-off scan at{" "}
            <Link className="underline hover:text-slate-900" href="/free-scan">
              /free-scan
            </Link>
            . Upgrade only when the value math actually shows up in your situation.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-800"
            >
              📅 Book a 15-min demo
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-900 hover:bg-slate-100"
            >
              See early adoption signals
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Questions? <a className="underline" href="mailto:info@axlescan.com">info@axlescan.com</a>{" "}— or comparison-shop at <Link className="underline" href="/compare">/compare</Link>.
          </p>
        </div>
      </article>
    </main>
  );
}
