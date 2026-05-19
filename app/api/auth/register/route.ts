// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createUser } from "../../../../src/lib/auth/userStore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, name, role } = body;

    if (!email || !password || !name) {
      return NextResponse.json({ error: "MISSING_FIELDS" }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "PASSWORD_TOO_SHORT" }, { status: 400 });
    }

    const user = await createUser({
      email,
      password,
      name,
      role: role === "org" ? "org" : "individual",
    });

    return NextResponse.json({ ok: true, id: user.id }, { status: 201 });
  } catch (err: any) {
    if (err.message === "EMAIL_EXISTS") {
      return NextResponse.json({ error: "EMAIL_EXISTS" }, { status: 409 });
    }
    console.error("[register]", err);
    return NextResponse.json({ error: "SERVER_ERROR" }, { status: 500 });
  }
}


