import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_PREFIXES = ["/connect"];

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // allow static / next internals
  if (
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  // allow public routes
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  // minimal auth check (placeholder)
  const hasSomeAuthCookie =
    req.cookies.get("sb-access-token")?.value ||
    req.cookies.get("supabase-auth-token")?.value ||
    req.cookies.get("sb:token")?.value;

  if (hasSomeAuthCookie) return NextResponse.next();

  // redirect to sign-in
  const url = req.nextUrl.clone();
  url.pathname = "/auth/signin";
  url.searchParams.set("callbackUrl", pathname + search);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api).*)"],
};
