// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  return NextResponse.json({ error: "USE_SUPABASE_AUTH" }, { status: 400 });
}
