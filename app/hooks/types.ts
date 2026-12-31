"use client";

/**
 * CaseStatus
 *
 * Three publishable states for a case study preview:
 * - "public": fully open — anyone can view the deep-dive
 * - "confidential": no view available — CTA opens an email contact
 * - "password-protected": view is gated behind a shared password validated
 *   server-side against process.env.CASE_PASSWORD. Used for sensitive
 *   client work that can be shown to recruiters/hiring managers on request.
 */
export type CaseStatus = "public" | "confidential" | "password-protected";

export interface CasePreview {
  id: string;
  title: string;
  tags: string[];
  caseSummary: string;
  impact: string[];
  status: CaseStatus;
  year: string;
  /**
   * Whether the mockup visuals for this case study were sanitized to
   * protect client confidentiality. Drives the small lock-icon
   * disclaimer overlaid on the home-page mockup tile.
   *
   * Note: distinct from `status` — a case study can be fully publishable
   * (status: "public") while its visuals still required adaptation
   * (e.g. flight-ops). Defaults to true when omitted to preserve the
   * conservative behavior for new previews.
   */
  confidentialVisuals?: boolean;
  /** "cover" fills the home tile edge to edge; omit for device mockups. */
  mockupFit?: "device" | "cover";
}
