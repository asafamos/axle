import { describe, expect, it } from "vitest";
import { RESULT_ID, reportFromStored } from "./stored-report";

const record = {
  url: "https://example.net/",
  summary: { violations: 1, critical: 1, serious: 0, moderate: 0, minor: 0, passes: 9 },
  violations: [
    {
      id: "image-alt",
      impact: "critical",
      help: "Images must have alternative text",
      helpUrl: "https://dequeuniversity.com/rules/axe/4.11/image-alt",
      nodes: [{ html: "<img>" }, { html: "<img>" }],
    },
  ],
};

describe("reportFromStored", () => {
  it("builds the email from the stored scan, with an absolute share link", () => {
    for (const input of [record, JSON.stringify(record)]) {
      const report = reportFromStored(input, "9pqxlGjxCk9024xB", "https://axlescan.com/");
      expect(report?.permalink).toBe("https://axlescan.com/r/9pqxlGjxCk9024xB");
      expect(report?.violations[0]).toMatchObject({ id: "image-alt", nodeCount: 2 });
      expect(report?.summary).toEqual({ critical: 1, serious: 0, moderate: 0, minor: 0 });
    }
  });

  it("returns null for a missing or unusable record", () => {
    for (const input of [null, "not json", {}, { url: "https://example.net/" }]) {
      expect(reportFromStored(input, "9pqxlGjxCk9024xB", "https://axlescan.com")).toBeNull();
    }
  });

  it("only accepts ids shaped like the ones we mint", () => {
    expect(RESULT_ID.test("9pqxlGjxCk9024xB")).toBe(true);
    expect(RESULT_ID.test("../../etc/passwd")).toBe(false);
    expect(RESULT_ID.test("short")).toBe(false);
  });
});
