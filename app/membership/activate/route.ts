// app/membership/activate/route.ts
import { NextResponse, type NextRequest } from "next/server";

export function GET(req: NextRequest) {
  const url = new URL(req.url);
  const next = (url.searchParams.get("next") || "/connect").trim();

  const res = NextResponse.redirect(new URL(next, req.url));

  // demo: 激活会员
  res.cookies.set("member", "active", {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });

  // ✅ demo: 同时设置 userId，否则 middleware 仍会拦
  res.cookies.set("userId", "demo", {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}

