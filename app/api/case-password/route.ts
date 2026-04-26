/**
 * /api/case-password
 *
 * Purpose:
 * Validates a submitted password for a password-protected case study and,
 * on success, issues an HMAC-signed unlock cookie that middleware uses to
 * gate the case-study route.
 *
 * Responsibilities:
 * - Authenticate against process.env.CASE_PASSWORD (server-side only)
 * - Issue a per-slug, HttpOnly, signed cookie on success
 * - Return a typed JSON response so the modal can render the right state
 *
 * Notes:
 * - Slug is included in the signed payload so a token issued for one case
 *   study cannot be reused to unlock another.
 * - The endpoint intentionally returns the same generic error for every
 *   non-success path so wrong-password and missing-config look identical
 *   to a remote attacker.
 */

import { NextRequest } from "next/server";
import { signUnlockToken, unlockCookieName } from "./_token/sign";

const SUPPORTED_SLUGS = new Set(["flight-ops", "offshore-logistics"]);
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

/**
 * Generic error payload returned on every failure path.
 *
 * Why:
 * The modal only needs to know "wrong password"; the server must not leak
 * whether the failure was bad input vs missing env vs unknown slug.
 */
const GENERIC_ERROR = {
  ok: false as const,
  error: "Incorrect password. Please try again.",
};

export async function POST(req: NextRequest) {
  const secret = process.env.CASE_PASSWORD;
  if (!secret) {
    return Response.json(GENERIC_ERROR, { status: 401 });
  }

  let body: { password?: unknown; slug?: unknown };
  try {
    body = (await req.json()) as { password?: unknown; slug?: unknown };
  } catch {
    return Response.json(GENERIC_ERROR, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  const slug = typeof body.slug === "string" ? body.slug : "";

  if (!SUPPORTED_SLUGS.has(slug)) {
    return Response.json(GENERIC_ERROR, { status: 401 });
  }

  if (password !== secret) {
    return Response.json(GENERIC_ERROR, { status: 401 });
  }

  const token = await signUnlockToken(slug, secret);

  /**
   * Cookie attributes:
   * - HttpOnly: token never readable from client JS
   * - SameSite=Lax: blocks third-party CSRF while preserving same-origin nav
   * - Secure in production only — keeps localhost dev (http) functional
   * - Path scoped to / so middleware sees it on the case-study route
   */
  const response = Response.json({ ok: true, slug });
  response.headers.append(
    "Set-Cookie",
    [
      `${unlockCookieName(slug)}=${token}`,
      "Path=/",
      `Max-Age=${COOKIE_MAX_AGE_SECONDS}`,
      "HttpOnly",
      "SameSite=Lax",
      process.env.NODE_ENV === "production" ? "Secure" : "",
    ]
      .filter(Boolean)
      .join("; "),
  );

  return response;
}
