/**
 * proxy
 *
 * Purpose:
 * Gate password-protected case studies at the edge so a direct URL hit
 * cannot bypass the home-page modal. Validates the per-slug unlock cookie
 * issued by /api/case-password against an HMAC re-derived from
 * process.env.CASE_PASSWORD.
 *
 * Used by:
 * - All requests to /case-studies/<protected-slug>
 *
 * Notes:
 * - Failed/missing tokens redirect to the home page work section so users
 *   can re-trigger the unlock modal without losing context. The `locked`
 *   query param is a hook the home page can later use to surface a toast
 *   or auto-open the modal for the requested slug.
 * - PROTECTED_SLUGS mirrors the API route — keep them in sync when adding
 *   new password-protected case studies.
 * - If CASE_PASSWORD is not configured, the route is treated as locked,
 *   which is the safe default.
 * - File convention rename in Next 16: `middleware` → `proxy`.
 *   See: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
 */

import { NextRequest, NextResponse } from "next/server";
import {
  signUnlockToken,
  timingSafeEqual,
  unlockCookieName,
} from "./app/api/case-password/_token/sign";

const PROTECTED_SLUGS = new Set(["flight-ops", "offshore-logistics"]);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const match = pathname.match(/^\/case-studies\/([^\/]+)\/?$/);
  if (!match) return NextResponse.next();

  const slug = match[1];
  if (!PROTECTED_SLUGS.has(slug)) return NextResponse.next();

  const secret = process.env.CASE_PASSWORD;
  if (!secret) {
    return redirectHome(request, slug);
  }

  const cookie = request.cookies.get(unlockCookieName(slug))?.value;
  if (!cookie) {
    return redirectHome(request, slug);
  }

  const expected = await signUnlockToken(slug, secret);
  if (!timingSafeEqual(cookie, expected)) {
    return redirectHome(request, slug);
  }

  return NextResponse.next();
}

/**
 * Redirects an unauthorized request back to the home-page work section.
 *
 * Why:
 * Sending users to /#work lands them where the case-study cards live so
 * they can re-trigger the unlock modal without losing context.
 */
function redirectHome(request: NextRequest, slug: string) {
  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = `?locked=${encodeURIComponent(slug)}`;
  url.hash = "work";
  return NextResponse.redirect(url);
}

/**
 * Limit Proxy execution to the case-study route. Keeps it off every
 * static asset and API request.
 */
export const config = {
  matcher: ["/case-studies/:slug*"],
};
