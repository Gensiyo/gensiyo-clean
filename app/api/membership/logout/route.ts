// app/api/membership/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.redirect(new URL("/membership", "http://localhost:3000"));

  res.cookies.set("userId", "", { path: "/", maxAge: 0 });
  res.cookies.set("member", "", { path: "/", maxAge: 0 });

  return res;
}

