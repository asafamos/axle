import { describe, expect, it } from "vitest";
import {
  defaultStatementInput,
  renderHebrewStatementHtml,
} from "./hebrew-template";

const body = (overrides: Partial<ReturnType<typeof defaultStatementInput>>) =>
  renderHebrewStatementHtml({ ...defaultStatementInput(), ...overrides }).split(
    "<body>",
  )[1];

describe("renderHebrewStatementHtml", () => {
  it("escapes markup typed into any field", () => {
    const payload = "<img src=x onerror=alert(1)>";
    const html = body({
      organisationName: payload,
      serviceDescription: payload,
      coordinatorName: payload,
      adjustments: [payload],
      limitations: [payload],
    });
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img src=x onerror=alert(1)&gt;");
  });

  it("links only http, https and mailto targets", () => {
    const html = body({
      serviceDescription:
        '[a](javascript:alert(1)) [b](https://example.com/x) [c](https://e.com/"onmouseover="x)',
    });
    expect(html).not.toContain('href="javascript:');
    expect(html).toContain('href="https://example.com/x"');
    expect(html).not.toContain('"onmouseover="');
  });

  it("keeps underscores inside addresses", () => {
    const html = body({ reportingEmail: "a_b_c@example.com" });
    expect(html).toContain("a_b_c@example.com");
  });

  it("claims nothing the user did not enter", () => {
    const html = body({ organisationName: "Org", websiteUrl: "https://e.com" });
    expect(html).not.toContain("בדיקת הנגישות האחרונה");
    expect(html).toContain("[פרטו כאן את ההתאמות שבוצעו בפועל באתר]");
  });
});
