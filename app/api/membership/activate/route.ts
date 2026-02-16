// app/api/membership/activate/route.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") || "/connect";

  const res = NextResponse.redirect(new URL(next, req.url));

  // demo：设置“已登录用户”
  res.cookies.set("userId", "demo-user", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });

  // demo：设置“会员 active”
  res.cookies.set("member", "active", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });

  return res;
}

