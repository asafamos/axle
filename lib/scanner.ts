import { readFileSync } from "fs";
import { join } from "path";
import type { Browser, LaunchOptions } from "playwright-core";
import { resolvePublic, startPublicOnlyProxy } from "./public-proxy";

export type AxeViolation = {
  id: string;
  impact: "minor" | "moderate" | "serious" | "critical" | null;
  tags: string[];
  description: string;
  help: string;
  helpUrl: string;
  nodes: Array<{
    html: string;
    target: string[];
    failureSummary: string;
  }>;
};

export type ScanResult = {
  url: string;
  scannedAt: string;
  title: string;
  violations: AxeViolation[];
  passes: number;
  incomplete: number;
  summary: {
    critical: number;
    serious: number;
    moderate: number;
    minor: number;
  };
  /**
   * Public-result fields populated by the /api/scan endpoint when the URL
   * is publicly resolvable. Not produced by the CLI / direct scanner calls
   * — those don't persist results to KV. Optional so existing callers
   * (CLI, tests) keep type-checking.
   */
  result_id?: string | null;
  permalink?: string | null;
};

const AXE_SCRIPT_PATH = join(
  process.cwd(),
  "node_modules",
  "axe-core",
  "axe.min.js"
);

// Serverless (Vercel / AWS Lambda) needs @sparticuz/chromium — Playwright's
// default browser download is not available in those runtimes. Locally we
// fall back to the full `playwright` package which manages its own browsers.
const IS_SERVERLESS =
  !!process.env.VERCEL || !!process.env.AWS_LAMBDA_FUNCTION_NAME;

async function launchBrowser(proxy?: { server: string }): Promise<Browser> {
  if (IS_SERVERLESS) {
    const [{ chromium: playwrightChromium }, sparticuzModule] = await Promise.all([
      import("playwright-core"),
      import("@sparticuz/chromium"),
    ]);
    const sparticuz = sparticuzModule.default;
    const executablePath = await sparticuz.executablePath();
    const options: LaunchOptions = {
      args: sparticuz.args,
      executablePath,
      headless: true,
      proxy,
    };
    return playwrightChromium.launch(options);
  }

  const { chromium: playwrightChromium } = await import("playwright");
  return playwrightChromium.launch({ headless: true, proxy });
}

/**
 * `publicOnly` is for anything that scans on our servers: it refuses localhost
 * and private-network addresses, including ones the page redirects to. The CLI
 * and CI leave it off, because scanning localhost is what they are for.
 */
export async function scanUrl(
  url: string,
  { publicOnly = false }: { publicOnly?: boolean } = {},
): Promise<ScanResult> {
  if (!/^https?:\/\//i.test(url)) {
    throw new Error("URL must start with http:// or https://");
  }
  if (publicOnly) await resolvePublic(new URL(url).hostname);

  let browser: Browser | null = null;
  let proxy: Awaited<ReturnType<typeof startPublicOnlyProxy>> | null = null;
  try {
    proxy = publicOnly ? await startPublicOnlyProxy() : null;
    browser = await launchBrowser(proxy ? { server: proxy.url } : undefined);
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (axle/0.1; +https://axlescan.com/bot)",
      viewport: { width: 1280, height: 800 },
      // axe-core is injected as a script; a strict Content-Security-Policy
      // would otherwise make the site impossible to scan.
      bypassCSP: true,
    });
    const page = await context.newPage();

    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    const title = await page.title();

    const axeSource = readFileSync(AXE_SCRIPT_PATH, "utf-8");
    await page.addScriptTag({ content: axeSource });

    const axeResults = await page.evaluate(async () => {
      // @ts-expect-error axe is injected at runtime
      return await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        },
        resultTypes: ["violations", "incomplete", "passes"],
      });
    });

    const violations = (axeResults.violations || []) as AxeViolation[];

    const summary = {
      critical: violations.filter((v) => v.impact === "critical").length,
      serious: violations.filter((v) => v.impact === "serious").length,
      moderate: violations.filter((v) => v.impact === "moderate").length,
      minor: violations.filter((v) => v.impact === "minor").length,
    };

    return {
      url,
      scannedAt: new Date().toISOString(),
      title,
      violations,
      passes: (axeResults.passes || []).length,
      incomplete: (axeResults.incomplete || []).length,
      summary,
    };
  } finally {
    if (browser) await browser.close();
    proxy?.close();
  }
}
