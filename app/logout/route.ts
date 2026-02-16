// app/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const c = await cookies();
  c.delete("userId");
  c.delete("username");
  c.delete("member");

  return NextResponse.redirect(new URL("/", req.url));
}

