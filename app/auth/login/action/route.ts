// app/auth/login/action/route.ts
import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const next = (form.get("next")?.toString() || "/connect").trim();

  const res = NextResponse.redirect(new URL(next, req.url));

  // demo 登录：只设置 userId（member 由 membership/activate 设置）
  res.cookies.set("userId", "demo", {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}

