import { describe, expect, it } from "vitest";
import { consentFor } from "./leads";

const now = new Date("2026-11-30T10:00:00.000Z");
const earlier = { contact_ok: true, contact_ok_at: "2026-11-01T00:00:00.000Z" };

describe("consentFor", () => {
  it("is off unless the box was ticked", () => {
    expect(consentFor(null, false, now)).toEqual({ contact_ok: false });
    expect(consentFor("x", false, now)).toEqual({ contact_ok: false });
  });

  it("records when it was granted", () => {
    expect(consentFor(null, true, now)).toEqual({
      contact_ok: true,
      contact_ok_at: now.toISOString(),
    });
  });

  it("survives a later submission without the tick, as object or JSON string", () => {
    expect(consentFor(earlier, false, now)).toEqual(earlier);
    expect(consentFor(JSON.stringify(earlier), false, now)).toEqual(earlier);
  });
});
