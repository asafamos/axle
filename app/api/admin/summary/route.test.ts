import { describe, expect, it, vi } from "vitest";

// The stored list repeats addresses: every submission used to be pushed to it.
const rows = ["a@site.co", "b@site.co", "a@site.co", "asaf@paprikadjs.com", "a@site.co", "asaf@paprikadjs.com"];
const redis = {
  lrange: async (_key: string, start: number, stop: number) =>
    rows.slice(start, stop === -1 ? undefined : stop + 1),
  get: async (key: string) => {
    if (key.startsWith("axle:lead:")) return { email: key.slice("axle:lead:".length) };
    return key === "axle:stats:leads:all" ? rows.length : null;
  },
  hgetall: async () => null,
};

vi.mock("@/lib/billing/kv", () => ({ kv: () => redis }));
vi.mock("@/lib/billing/polar", () => ({
  polar: () => {
    throw new Error("no Polar in tests");
  },
}));
vi.stubEnv("ADMIN_TOKEN", "test-token");
// npm and Marketplace figures are fetched by the same route; keep the test offline.
vi.stubGlobal("fetch", async () => new Response("{}"));

const { GET } = await import("./route");

describe("/api/admin/summary leads", () => {
  it("counts each address once", async () => {
    const res = await GET(
      new Request("https://axlescan.com/api/admin/summary", {
        headers: { authorization: "Bearer test-token" },
      }),
    );
    const { stats: data } = await res.json();

    expect(data.leads_external_count).toBe(2);
    expect(data.leads_internal_count).toBe(1);
    expect(data.leads_all_time).toBe(3);
    expect(data.leads_recent.map((l: { email: string }) => l.email)).toEqual([
      "a@site.co",
      "b@site.co",
      "asaf@paprikadjs.com",
    ]);
  });
});
