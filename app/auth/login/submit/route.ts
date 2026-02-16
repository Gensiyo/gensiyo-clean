// app/auth/login/submit/route.ts
import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const next = (form.get("next")?.toString() || "/connect").trim();

  const res = NextResponse.redirect(new URL(next, req.url));

  // demo: set userId cookie
  res.cookies.set("userId", "demo", { path: "/", maxAge: 60 * 60 * 24 * 30 });

  return res;
}

