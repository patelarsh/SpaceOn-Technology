import { NextResponse, type NextRequest } from "next/server";
import {
  MAIN_SITE_ORIGIN,
  VERIFY_SITE_ORIGIN,
  isLocalHost,
  isVerifyHost,
} from "@/lib/verifyHost";

const PASSTHROUGH_PREFIXES = [
  "/_next/",
  "/images/",
  "/api/certificates/verify",
];

const PASSTHROUGH_FILES = new Set([
  "/favicon.ico",
  "/icon.png",
  "/apple-icon.png",
  "/robots.txt",
  "/sitemap.xml",
]);

export function proxy(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const { pathname, search } = request.nextUrl;

  if (
    PASSTHROUGH_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    PASSTHROUGH_FILES.has(pathname)
  ) {
    return NextResponse.next();
  }

  if (!isVerifyHost(host)) {
    if (
      !isLocalHost(host) &&
      (pathname === "/verify-certificate" || pathname === "/verify-certificate/")
    ) {
      return NextResponse.redirect(`${VERIFY_SITE_ORIGIN}/${search}`, 308);
    }
    return NextResponse.next();
  }

  if (pathname === "/verify-certificate" || pathname === "/verify-certificate/") {
    return NextResponse.redirect(`${VERIFY_SITE_ORIGIN}/${search}`, 308);
  }

  if (pathname === "/") {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = "/verify-certificate";
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.redirect(`${MAIN_SITE_ORIGIN}${pathname}${search}`, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
