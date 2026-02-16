import { NextResponse, type NextRequest } from "next/server";

export function GET(req: NextRequest) {
  const url = new URL(req.url);
  const next = (url.searchParams.get("next") || "/connect/board").trim();

  const res = NextResponse.redirect(new URL(next, req.url));
  res.cookies.set("connect_rules", "yes", {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
  });
  return res;
}

