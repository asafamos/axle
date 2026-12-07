/**
 * Minimal dependency-free SVG badge generator (shields.io visual style).
 * Used both for our own badge and for a shields.io-compatible endpoint that
 * any consumer can embed.
 */

export type BadgeInput = {
  label: string;
  message: string;
  color: BadgeColor;
  labelColor?: string;
};

export type BadgeColor =
  | "brightgreen"
  | "green"
  | "yellow"
  | "orange"
  | "red"
  | "lightgrey"
  | "blue";

const PALETTE: Record<BadgeColor, string> = {
  brightgreen: "#4c1",
  green: "#97ca00",
  yellow: "#dfb317",
  orange: "#fe7d37",
  red: "#e05d44",
  lightgrey: "#9f9f9f",
  blue: "#007ec6",
};

// Approximate character-width table in 110-unit shields.io units.
// Good enough for ASCII + common Latin characters.
const CHAR_WIDTH = 6;

function textWidth(s: string): number {
  return Math.max(20, s.length * CHAR_WIDTH + 10);
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderBadgeSvg(input: BadgeInput): string {
  const label = escapeXml(input.label);
  const message = escapeXml(input.message);
  const labelColor = input.labelColor ?? "#555";
  const msgColor = PALETTE[input.color] ?? PALETTE.lightgrey;
  const lw = textWidth(label);
  const mw = textWidth(message);
  const total = lw + mw;
  const labelX = lw / 2;
  const msgX = lw + mw / 2;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="20" role="img" aria-label="${label}: ${message}">
  <title>${label}: ${message}</title>
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <clipPath id="r"><rect width="${total}" height="20" rx="3" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${lw}" height="20" fill="${labelColor}"/>
    <rect x="${lw}" width="${mw}" height="20" fill="${msgColor}"/>
    <rect width="${total}" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" text-rendering="geometricPrecision" font-size="11">
    <text aria-hidden="true" x="${labelX}" y="15" fill="#010101" fill-opacity=".3">${label}</text>
    <text x="${labelX}" y="14">${label}</text>
    <text aria-hidden="true" x="${msgX}" y="15" fill="#010101" fill-opacity=".3">${message}</text>
    <text x="${msgX}" y="14">${message}</text>
  </g>
</svg>`;
}

const STANDARDS = ["WCAG 2.1 AA", "WCAG 2.2 AA"] as const;

/**
 * The badge says which standard a site is working towards. It carries no scan
 * result, so it must not look like one: the text comes from this list only, and
 * there is no "passing" state for anyone to claim under our name.
 */
export function targetBadge(standard: string | null): BadgeInput {
  return {
    label: "accessibility target",
    message: STANDARDS.find((s) => s === standard) ?? STANDARDS[0],
    color: "blue",
  };
}

/** shields.io endpoint-badge response shape. */
export type EndpointResponse = {
  schemaVersion: 1;
  label: string;
  message: string;
  color: string;
};

export function targetEndpoint(standard: string | null): EndpointResponse {
  const { label, message, color } = targetBadge(standard);
  return { schemaVersion: 1, label, message, color };
}
