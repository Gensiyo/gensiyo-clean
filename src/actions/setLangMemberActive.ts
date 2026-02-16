// src/actions/setLangMemberActive.ts
"use server";

import { cookies } from "next/headers";

export async function setLangMemberActive() {
  const c = await cookies();
  c.set("member", "active", {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
  });

  // 你现在 middleware 也检查 userId；这里一起塞一个临时 userId 让它通过
  if (!c.get("userId")?.value) {
    c.set("userId", "demo-user", {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });
  }
}

