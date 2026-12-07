import { NextResponse } from "next/server";

export const runtime = "edge";

/**
 * /openapi.yaml — OpenAPI 3.1 spec for the public axle scan endpoint.
 * (Pinned to 3.1.0 because ChatGPT GPT builder rejects 3.0.x —
 * the validator hard-codes "must be 3.1.0 or 3.1.1".)
 * Discovered automatically by:
 *   - LLM agent frameworks that probe /.well-known/ai-plugin.json
 *     and follow the api.url pointer.
 *   - ChatGPT GPT builders ("Add Action" → import via URL).
 *   - Claude / Anthropic Tool Use users who paste this URL into
 *     their tool config UI.
 *   - mcp-server bridge tools.
 *
 * We serve YAML (not JSON) because most agent frameworks default to
 * looking for the YAML form. JSON is offered separately at
 * /openapi.json if anyone needs it (TODO: add when first ask).
 */
export function GET() {
  const yaml = `openapi: 3.1.0
info:
  title: axle a11y / WCAG scanner
  description: |
    Scan any public URL for WCAG 2.2 AA accessibility violations using axe-core 4.11.
    Returns a structured report of violations with their severity. Scans of public
    pages also get a link (/r/<id>) that anyone with it can open for 30 days.

    Used as a tool by ChatGPT GPTs, Claude tool-use applications, and any
    agent framework that wants to answer "is this website accessible?".
  version: "1.0.0"
  contact:
    email: info@axlescan.com
  license:
    name: MIT (extension code) / proprietary (hosted scan service)
    url: https://axlescan.com/terms
servers:
  - url: https://axlescan.com
    description: Production hosted axle scanner
paths:
  /api/scan:
    post:
      operationId: scanUrlForAccessibility
      summary: Scan a URL for WCAG 2.2 AA accessibility violations
      description: |
        Runs axe-core 4.11 on the URL in headless Chromium and returns the
        violation report. Public pages get a shareable URL at
        /r/<result_id>, kept 30 days. No API key is required; usage
        limits may apply.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [url]
              properties:
                url:
                  type: string
                  format: uri
                  description: The URL to scan. Must be a public http or https address.
                  example: "https://example.com"
                source:
                  type: string
                  description: Optional client identifier — used by axle to track which surface drove the scan. Pass your tool name (e.g., "claude-tool", "openai-gpt", "vscode").
                  example: "claude-tool"
      responses:
        '200':
          description: Scan completed
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ScanResult'
        '400':
          description: Invalid URL or scan failed
        '402':
          description: Daily limit for calls without a paid key reached
components:
  schemas:
    ScanResult:
      type: object
      properties:
        url:
          type: string
        scannedAt:
          type: string
          format: date-time
        title:
          type: string
        passes:
          type: integer
        incomplete:
          type: integer
        result_id:
          type: string
          description: Opaque identifier for the public scan result page
          example: "9Af5ha3B7MocgpMf"
        permalink:
          type: string
          description: Path on axlescan.com where the public result is rendered
          example: "/r/9Af5ha3B7MocgpMf"
        summary:
          type: object
          properties:
            critical:
              type: integer
            serious:
              type: integer
            moderate:
              type: integer
            minor:
              type: integer
        violations:
          type: array
          items:
            $ref: '#/components/schemas/Violation'
    Violation:
      type: object
      properties:
        id:
          type: string
          description: axe-core rule ID
          example: "color-contrast"
        impact:
          type: string
          enum: [critical, serious, moderate, minor]
        help:
          type: string
          description: Plain-English summary of the violation
        helpUrl:
          type: string
          format: uri
        tags:
          type: array
          items:
            type: string
          description: WCAG success criteria + standard tags (e.g., wcag2aa, wcag143)
        nodes:
          type: array
          items:
            type: object
            properties:
              html:
                type: string
              target:
                type: array
                items:
                  type: string
              failureSummary:
                type: string
`;
  return new NextResponse(yaml, {
    status: 200,
    headers: {
      "Content-Type": "application/yaml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
