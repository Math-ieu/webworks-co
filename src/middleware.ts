import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const legacyRedirects: Record<string, string> = {
  "/fr": "/",
  "/en": "/",
  "/about": "/a-propos",
  "/fr/about": "/a-propos",
  "/en/about": "/a-propos",
  "/service": "/services",
  "/fr/service": "/services",
  "/en/service": "/services",
  "/web": "/developpement-web",
  "/fr/web": "/developpement-web",
  "/en/web": "/developpement-web",
  "/mobile": "/developpement-mobile",
  "/fr/mobile": "/developpement-mobile",
  "/en/mobile": "/developpement-mobile",
  "/desktop": "/logiciel-sur-mesure",
  "/fr/desktop": "/logiciel-sur-mesure",
  "/en/desktop": "/logiciel-sur-mesure",
  "/cybersecurity": "/cybersecurite",
  "/fr/cybersecurity": "/cybersecurite",
  "/en/cybersecurity": "/cybersecurite",
  "/team": "/equipe",
  "/fr/team": "/equipe",
  "/en/team": "/equipe",
  "/booking": "/reservation",
  "/fr/booking": "/reservation",
  "/en/booking": "/reservation",
  "/fr/contact": "/contact",
  "/en/contact": "/contact",
};

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  if (host === "webworks-co.dev") {
    const newUrl = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://www.webworks-co.dev");
    return NextResponse.redirect(newUrl, 301);
  }

  const { pathname } = request.nextUrl;

  // Direct legacy path matching
  if (legacyRedirects[pathname]) {
    const redirectUrl = new URL(legacyRedirects[pathname], request.url);
    return NextResponse.redirect(redirectUrl, 301);
  }

  // Dynamic team profile legacy redirects (/fr/team/xyz or /en/team/xyz or /team/xyz)
  const teamMatch = pathname.match(/^\/(?:fr\/|en\/)?team\/(.+)$/);
  if (teamMatch) {
    const slug = teamMatch[1];
    const redirectUrl = new URL(`/equipe/${slug}`, request.url);
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|img|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
