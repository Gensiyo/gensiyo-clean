// src/actions/auth.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

function makeUserId() {
  // 临时方案：以后换成真正 auth user id
  return `u_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

export async function signIn() {
  const c = await cookies();
  const userId = c.get("userId")?.value ?? makeUserId();

  c.set("userId", userId, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: "lax",
  });

  // 登录后去 membership（让用户付费/激活）
  redirect("/membership");
}

export async function signOut() {
  const c = await cookies();

  // 删除 cookie（maxAge=0）
  c.set("userId", "", { path: "/", maxAge: 0 });
  c.set("member", "", { path: "/", maxAge: 0 });
  c.set("lang", "", { path: "/", maxAge: 0 });

  redirect("/");
}

export async function activateMembershipDemo() {
  const c = await cookies();
  const userId = c.get("userId")?.value;

  // 没登录就先去登录
  if (!userId) redirect("/login");

  // Demo：直接给 active（以后这里接 Stripe / DB）
  c.set("member", "active", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days demo
    sameSite: "lax",
  });

  redirect("/connect");
}

