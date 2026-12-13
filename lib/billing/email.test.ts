import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.fn(async (_message: { text: string; html: string }) => ({
  error: null,
}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const report = {
  to: "someone@example.com",
  url: "https://example.com/",
  violations: [],
  summary: { critical: 0, serious: 0, moderate: 0, minor: 0 },
};

// A report is something the visitor asked for. A paid offer inside it could make
// it an advertisement (section 30A: "פרסומת" in the subject), so it has none.
describe("sendScanReportEmail", () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = "re_test";
    send.mockClear();
  });

  for (const locale of ["en", "he"] as const) {
    it(`carries no paid offer (${locale})`, async () => {
      const { sendScanReportEmail } = await import("./email");
      expect(await sendScanReportEmail({ ...report, locale })).toBe(true);
      const { text, html } = send.mock.calls[0][0];
      expect(text + html).not.toMatch(/\$19|\/pricing/);
      expect(text).toContain("wordpress.org/plugins/asafamos-accessibility-scanner");
    });
  }
});
