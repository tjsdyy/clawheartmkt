import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

function getLocale(request: NextRequest): string {
  // Check Accept-Language header
  const acceptLang = request.headers.get("accept-language") || "";
  if (acceptLang.includes("zh")) return "zh";
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if pathname already has a locale prefix
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    // If it's the default locale prefix, redirect to remove it
    // e.g. /en/skills → /skills
    if (
      pathname.startsWith(`/${defaultLocale}/`) ||
      pathname === `/${defaultLocale}`
    ) {
      const newPath = pathname.replace(`/${defaultLocale}`, "") || "/";
      return NextResponse.redirect(new URL(newPath, request.url));
    }
    return;
  }

  // No locale in pathname — rewrite to default locale internally
  // e.g. /skills → /en/skills (internal rewrite, URL stays as /skills)
  const locale = getLocale(request);

  // If browser prefers Chinese, redirect to /zh/...
  if (locale === "zh") {
    request.nextUrl.pathname = `/${locale}${pathname}`;
    return NextResponse.redirect(request.nextUrl);
  }

  // For default locale (en), rewrite internally (no prefix in URL)
  request.nextUrl.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(request.nextUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
