import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const email = body.email?.trim();
    const name = body.name?.trim();

    if (!email || !name) {
      return NextResponse.json(
        { error: "Missing name or email" },
        { status: 400 }
      );
    }

    // ⭐ 写入 Member Cookie（GENSIYO v1）
    cookies().set({
      name: "member",
      value: "active",
      httpOnly: true,
      path: "/",
    });

    cookies().set({
      name: "memberName",
      value: name,
      path: "/",
    });

    cookies().set({
      name: "memberEmail",
      value: email,
      path: "/",
    });

    return NextResponse.json({
      success: true,
      redirect: "/",
    });

  } catch (e) {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 500 }
    );
  }
}

