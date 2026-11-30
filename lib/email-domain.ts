import * as dns from "node:dns/promises";

export type MailResolver = {
  resolveMx: (domain: string) => Promise<Array<{ exchange: string; priority: number }>>;
  resolve4: (domain: string) => Promise<string[]>;
  resolve6: (domain: string) => Promise<string[]>;
};

/** DNS answers meaning "there is no such record", as opposed to "the lookup failed". */
const NO_RECORD = new Set(["ENOTFOUND", "ENODATA"]);
const TIMEOUT_MS = 3000;

/** The records, [] when DNS says there are none, or null when we could not find out. */
async function lookup<T>(query: () => Promise<T[]>): Promise<T[] | null> {
  try {
    return await query();
  } catch (err) {
    const code = (err as { code?: string }).code ?? "";
    return NO_RECORD.has(code) ? [] : null;
  }
}

/**
 * Can mail be delivered to this address's domain at all? Catches typos and made-up
 * domains before we send a report that can only bounce.
 *
 * Fails open: a slow or broken resolver must never turn a real visitor away, so
 * only a definite "this domain has nowhere to deliver to" returns false.
 */
export async function emailDomainAcceptsMail(
  email: string,
  resolver: MailResolver = dns,
  timeoutMs: number = TIMEOUT_MS,
): Promise<boolean> {
  const domain = email.slice(email.lastIndexOf("@") + 1).toLowerCase();
  if (!domain) return false;

  const check = async (): Promise<boolean> => {
    const mx = await lookup(() => resolver.resolveMx(domain));
    if (mx === null) return true;
    // A lone empty / "." exchange is a "null MX": the domain refuses mail (RFC 7505).
    if (mx.length > 0) return mx.some((r) => r.exchange !== "" && r.exchange !== ".");
    // With no MX at all, mail goes to the address record (RFC 5321 §5.1).
    const [v4, v6] = await Promise.all([
      lookup(() => resolver.resolve4(domain)),
      lookup(() => resolver.resolve6(domain)),
    ]);
    if (v4 === null || v6 === null) return true;
    return v4.length + v6.length > 0;
  };

  let timer: ReturnType<typeof setTimeout> | undefined;
  const giveUp = new Promise<boolean>((resolve) => {
    timer = setTimeout(() => resolve(true), timeoutMs);
  });
  try {
    return await Promise.race([check(), giveUp]);
  } finally {
    clearTimeout(timer);
  }
}
