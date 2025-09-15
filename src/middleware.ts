import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// 需要登录的路径前缀
const protectedPrefixes = ["/connect", "/mirror/pro", "/mirror/enterprise"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 命中保护路径
  const needAuth = protectedPrefixes.some((p) => pathname.startsWith(p));
  if (!needAuth) return NextResponse.next();

  // 检查是否有有效 session（基于 JWT）
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (token) return NextResponse.next();

  // 未登录，重定向到 /auth
  const loginUrl = new URL("/auth", req.url);
  loginUrl.searchParams.set("next", pathname); // 登录后回跳
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/connect/:path*", "/mirror/pro/:path*", "/mirror/enterprise/:path*"],
};

