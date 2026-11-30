/** Permission to email a lead about more than the report they asked for. */
export type Consent = { contact_ok: boolean; contact_ok_at?: string };

/** A stored lead as KV returns it: a parsed object, a JSON string, or nothing usable. */
export function storedConsent(record: unknown): Consent {
  let value = record;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return { contact_ok: false };
    }
  }
  const lead = value as Partial<Consent> | null | undefined;
  return lead?.contact_ok === true
    ? { contact_ok: true, contact_ok_at: lead.contact_ok_at }
    : { contact_ok: false };
}

/**
 * Consent is only ever granted by ticking the box. A later submission without the
 * tick does not withdraw an earlier one (withdrawal is a request to us), and it
 * must survive the lead record being overwritten.
 */
export function consentFor(previous: unknown, ticked: boolean, now: Date): Consent {
  return ticked ? { contact_ok: true, contact_ok_at: now.toISOString() } : storedConsent(previous);
}
