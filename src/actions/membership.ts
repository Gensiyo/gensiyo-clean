// src/actions/membership.ts
"use server";

import { cookies } from "next/headers";

export async function activateMembership() {
  const c = await cookies();

  // 临时模拟：假装登录 + 订阅激活
  c.set("userId", "demo-user", { path: "/", maxAge: 60 * 60 * 24 * 365 });
  c.set("member", "active", { path: "/", maxAge: 60 * 60 * 24 * 30 });
}

export async function logoutMembership() {
  const c = await cookies();
  c.delete("userId");
  c.delete("member");
}
