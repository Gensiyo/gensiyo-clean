// app/login/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const form = await req.formData();
  const username = String(form.get("username") || "").trim();

  if (!username) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 生成一个“临时 userId”
  const userId = `u_${username}_${Date.now()}`;

  const c = await cookies();
  c.set("userId", userId, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  c.set("username", username, { path: "/", maxAge: 60 * 60 * 24 * 365 });

  // 注意：此处不自动开会员，只是登录
  return NextResponse.redirect(new URL("/membership", req.url));
}

