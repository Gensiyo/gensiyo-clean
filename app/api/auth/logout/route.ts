import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const c = cookies();

  c.delete("member");
  c.delete("memberName");
  c.delete("memberEmail");

  return NextResponse.json({ success: true });
}

