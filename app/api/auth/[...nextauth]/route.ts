// Not used - authentication handled by Supabase
import { NextRequest, NextResponse } from "next/server";
export async function GET(req: NextRequest) {
  return NextResponse.json({ error: "USE_SUPABASE_AUTH" }, { status: 400 });
}
export async function POST(req: NextRequest) {
  return NextResponse.json({ error: "USE_SUPABASE_AUTH" }, { status: 400 });
}
