// middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const COOKIE = "gensiyo_locale";
const SUPPORTED = new Set(["en", "de", "zh"] as const);

function pickFromAcceptLanguage(header: string | null): "en" | "de" | "zh" {
  const h = (header ?? "").toLowerCase();
  // sehr simpel: Deutsch > Chinesisch > Englisch
  if (h.includes("de")) return "de";
  if (h.includes("zh")) return "zh";
  return "en";
}

export function middleware(req: NextRequest) {
  const existing = req.cookies.get(COOKIE)?.value;

  if (existing && SUPPORTED.has(existing as any)) {
    return NextResponse.next();
  }

  const inferred = pickFromAcceptLanguage(req.headers.get("accept-language"));
  const res = NextResponse.next();
  res.cookies.set(COOKIE, inferred, {
    path: "/",
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365, // 1 Jahr
  });
  return res;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

