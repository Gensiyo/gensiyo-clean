import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname, search } = req.nextUrl;

  const protectedPrefixes = ["/connect", "/mirror/pro", "/mirror/enterprise"];
  const needAuth = protectedPrefixes.some((p) => pathname.startsWith(p));

  if (needAuth && !token) {
    const url = req.nextUrl.clone();
    url.pathname = "/auth/signin";
    url.search = `?callbackUrl=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/connect/:path*", "/mirror/pro/:path*", "/mirror/enterprise/:path*"],
};

