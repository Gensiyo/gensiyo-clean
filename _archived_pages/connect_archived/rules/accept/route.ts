// app/connect/rules/accept/route.ts
import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const next = (form.get("next")?.toString() || "/connect").trim();

  const res = NextResponse.redirect(new URL(next, req.url));

  // 会话级允许：不记录个人态度，仅记录“已完成条款确认”
  res.cookies.set("connectRules", "accepted", {
    path: "/",
    httpOnly: false, // demo 阶段便于观察；上线可改 true
    sameSite: "lax",
    maxAge: 60 * 60, // 1 hour（你也可改成 24h）
  });

  return res;
}

