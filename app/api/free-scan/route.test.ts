import { beforeEach, describe, expect, it, vi } from "vitest";

const store = new Map<string, unknown>();
const redis = {
  get: async (k: string) => store.get(k) ?? null,
  set: async (k: string, v: unknown) => void store.set(k, v),
  incr: async (k: string) => {
    const n = Number(store.get(k) ?? 0) + 1;
    store.set(k, n);
    return n;
  },
  expire: async () => 1,
  lpush: async () => 1,
};
const scanUrl = vi.fn(async () => ({ url: "https://example.org/", violations: [], summary: {} }));

vi.mock("@/lib/billing/kv", () => ({ kv: () => redis }));
vi.mock("@/lib/scanner", () => ({ scanUrl }));
vi.mock("@/lib/email-domain", () => ({ emailDomainAcceptsMail: async () => true }));
vi.mock("@/lib/billing/email", () => ({
  sendLeadNotificationEmail: async () => {},
  sendScanReportEmail: async () => true,
}));

const { POST } = await import("./route");

const request = (email: string, ip: string) =>
  POST(
    new Request("https://axlescan.com/api/free-scan", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify({ email, url: "https://example.org/" }),
    }),
  );

describe("/api/free-scan limits", () => {
  beforeEach(() => {
    store.clear();
    scanUrl.mockClear();
  });

  it("stops one address after 5 reports a day", async () => {
    for (let i = 0; i < 5; i++) expect((await request("a@example.org", `203.0.113.${i}`)).status).toBe(200);
    expect((await request("a@example.org", "203.0.113.99")).status).toBe(429);
  });

  it("stops one IP after 10 reports a day, whatever addresses it types", async () => {
    for (let i = 0; i < 10; i++) expect((await request(`u${i}@example.org`, "198.51.100.1")).status).toBe(200);
    expect((await request("u10@example.org", "198.51.100.1")).status).toBe(429);
    expect(scanUrl).toHaveBeenCalledTimes(10);
    expect((await request("other@example.org", "198.51.100.2")).status).toBe(200);
  });
});
