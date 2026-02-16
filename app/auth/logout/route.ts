// app/auth/logout/route.ts
import { NextResponse, type NextRequest } from "next/server";

export function GET(req: NextRequest) {
  const url = new URL(req.url);
  const next = (url.searchParams.get("next") || "/").trim();

  const res = NextResponse.redirect(new URL(next, req.url));

  // clear cookies used by demo gate
  res.cookies.set("userId", "", { path: "/", maxAge: 0 });
  res.cookies.set("member", "", { path: "/", maxAge: 0 });

  return res;
}

