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

describe("sendScanReportEmail", () => {
  beforeEach(() => {
    process.env.RESEND_API_KEY = "re_test";
    send.mockClear();
  });

  for (const locale of ["en", "he"] as const) {
    it(`leaves the paid plan out without consent (${locale})`, async () => {
      const { sendScanReportEmail } = await import("./email");
      await sendScanReportEmail({ ...report, locale });
      const { text, html } = send.mock.calls[0][0];
      expect(text + html).not.toMatch(/\$19|\/pricing/);
    });

    it(`mentions it, with a way out, with consent (${locale})`, async () => {
      const { sendScanReportEmail } = await import("./email");
      await sendScanReportEmail({ ...report, locale, offers: true });
      const { text, html } = send.mock.calls[0][0];
      for (const part of [text, html]) {
        expect(part).toContain("$19");
        expect(part).toMatch(/opt out|להסרה/);
      }
    });
  }
});
