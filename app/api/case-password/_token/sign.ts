/**
 * case-password/_token/sign
 *
 * Purpose:
 * Shared HMAC signing utility for password-protected case studies.
 * Co-located with the API route that issues the cookie, and re-imported
 * by middleware.ts so the issuing and verifying sides cannot drift.
 *
 * Used by:
 * - app/api/case-password/route.ts (issues the cookie after a successful unlock)
 * - middleware.ts (verifies the cookie before serving a gated case study)
 *
 * Notes:
 * - Uses Web Crypto so the same module works in Node.js and Edge runtimes.
 * - Cookie name is namespaced per slug so unlocks stay isolated and adding
 *   another password-protected case study later does not leak access.
 */

const TOKEN_PURPOSE = "case-study:unlock";

/**
 * Builds the per-slug cookie name for an unlock token.
 *
 * Why:
 * Centralized so the API route and middleware never disagree on the
 * cookie used for a given case study.
 */
export function unlockCookieName(slug: string): string {
  return `case_unlock_${slug.replace(/[^a-z0-9_-]/gi, "_")}`;
}

/**
 * Signs an unlock token for the given slug using the shared password.
 *
 * Inputs:
 * - slug: case study identifier the token authorizes
 * - secret: shared password (process.env.CASE_PASSWORD)
 *
 * Returns:
 * - Hex-encoded HMAC-SHA256 string suitable for storing in a cookie.
 *
 * Notes:
 * - The TOKEN_PURPOSE prefix prevents the signature from being reusable
 *   for any other context that might share the same secret.
 */
export async function signUnlockToken(
  slug: string,
  secret: string,
): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`${TOKEN_PURPOSE}:${slug}`),
  );
  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Constant-time comparison for two equal-length strings.
 *
 * Why:
 * Prevents timing attacks when comparing the user's cookie token against
 * the server-recomputed expected token.
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}
