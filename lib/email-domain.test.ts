import { describe, expect, it } from "vitest";
import { emailDomainAcceptsMail, type MailResolver } from "./email-domain";

const dnsError = (code: string) => Object.assign(new Error(code), { code });
const none = () => Promise.reject(dnsError("ENOTFOUND"));

function resolver(overrides: Partial<MailResolver> = {}): MailResolver {
  return { resolveMx: none, resolve4: none, resolve6: none, ...overrides };
}

describe("emailDomainAcceptsMail", () => {
  it("accepts a domain with an MX record", async () => {
    const r = resolver({ resolveMx: async () => [{ exchange: "mx.example.net", priority: 10 }] });
    expect(await emailDomainAcceptsMail("a@example.net", r)).toBe(true);
  });

  it("rejects a domain that does not exist", async () => {
    expect(await emailDomainAcceptsMail("gggg@hhhg.gmail.invalid", resolver())).toBe(false);
  });

  it("rejects a null MX", async () => {
    const r = resolver({ resolveMx: async () => [{ exchange: "", priority: 0 }] });
    expect(await emailDomainAcceptsMail("a@nomail.net", r)).toBe(false);
  });

  it("falls back to the address record when there is no MX", async () => {
    const r = resolver({
      resolveMx: () => Promise.reject(dnsError("ENODATA")),
      resolve4: async () => ["192.0.2.1"],
    });
    expect(await emailDomainAcceptsMail("a@a-only.net", r)).toBe(true);
  });

  it("does not turn a visitor away when the lookup itself fails", async () => {
    const r = resolver({ resolveMx: () => Promise.reject(dnsError("ESERVFAIL")) });
    expect(await emailDomainAcceptsMail("a@flaky.net", r)).toBe(true);
  });

  it("does not wait forever for a resolver", async () => {
    const r = resolver({ resolveMx: () => new Promise(() => {}) });
    expect(await emailDomainAcceptsMail("a@slow.net", r, 20)).toBe(true);
  });
});
