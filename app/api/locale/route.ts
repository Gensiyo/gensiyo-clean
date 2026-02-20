import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SUPPORTED = new Set(["en", "de", "zh"]);

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const incoming = String(body?.locale || "").toLowerCase(); // ✅ 接受 locale
  const value = SUPPORTED.has(incoming) ? incoming : "en";

  const res = NextResponse.json({ ok: true, locale: value });

  res.cookies.set("gensiyo_locale", value, {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });

  return res;
}

// 可选：你想支持 GET 也行（方便调试）
export async function GET() {
  return NextResponse.json({ ok: true });
}

