// app/api/membership/cancel/route.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") || "/membership";

  const res = NextResponse.redirect(new URL(next, req.url));

  // 取消会员（保留 userId 也可以；这里一起清理更干净）
  res.cookies.delete("member");
  // res.cookies.delete("userId");

  return res;
}

