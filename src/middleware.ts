import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, localeCookieName } from "./i18n/config";

function getPreferredLocale(request: NextRequest): string {
  const cookieLocale = request.cookies.get(localeCookieName)?.value;
  if (cookieLocale && (cookieLocale === "fr" || cookieLocale === "en")) {
    return cookieLocale;
  }

  const acceptLang = request.headers.get("accept-language") || "";
  if (acceptLang.toLowerCase().includes("en")) {
    return "en";
  }

  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  if (host === "webworks-co.dev") {
    const newUrl = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://www.webworks-co.dev");
    return NextResponse.redirect(newUrl, 301);
  }

  const { pathname } = request.nextUrl;

  // Check if pathname starts with a locale prefix (e.g. /fr or /en)
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    const segments = pathname.split("/");
    const locale = segments[1];
    const remainingPath = "/" + segments.slice(2).join("/");

    // Set request headers so pages can read the current locale
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-locale", locale);

    const response = NextResponse.rewrite(new URL(remainingPath, request.url), {
      request: {
        headers: requestHeaders,
      },
    });

    // Save the preferred language in a cookie
    response.cookies.set(localeCookieName, locale, {
      path: "/",
      maxAge: 31536000, // 1 year
      sameSite: "lax",
    });

    return response;
  }

  // Redirect to URL with the prefix (e.g. /about -> /fr/about)
  const locale = getPreferredLocale(request);
  const redirectUrl = new URL(`/${locale}${pathname === "/" ? "" : pathname}`, request.url);
  
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next, public assets, sitemap/robots, etc.)
    "/((?!api|_next/static|_next/image|img|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
