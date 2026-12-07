import { beforeEach, describe, expect, it, vi } from "vitest";

const update = vi.fn(async (_customerId: string, _status: string) => {});
let event: { type: string; data: Record<string, unknown> };

vi.mock("@polar-sh/sdk/webhooks", () => ({
  validateEvent: () => event,
  WebhookVerificationError: class extends Error {},
}));
vi.mock("@/lib/billing/keys", () => ({ updateStatusByCustomerId: update }));
vi.mock("@/lib/billing/deliver", () => ({ deliverKey: vi.fn() }));

async function deliver(type: string, status: string) {
  event = { type, data: { id: "sub", status, customerId: "cus" } };
  const { POST } = await import("./route");
  await POST(new Request("http://x", { method: "POST", body: "{}" }));
}

describe("polar webhook: cancellation", () => {
  beforeEach(() => {
    process.env.POLAR_WEBHOOK_SECRET = "test";
    update.mockClear();
  });

  it("keeps access until the paid period ends", async () => {
    await deliver("subscription.canceled", "active");
    expect(update).toHaveBeenCalledWith("cus", "active");
  });

  it("ends access when the subscription is revoked", async () => {
    await deliver("subscription.revoked", "canceled");
    expect(update).toHaveBeenCalledWith("cus", "canceled");
  });
});
