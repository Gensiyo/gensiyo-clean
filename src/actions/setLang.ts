// src/actions/setLang.ts
"use server";

import { cookies } from "next/headers";
import type { Lang } from "@/lib/mdx";

export async function setLang(lang: Lang) {
  const c = await cookies();
  c.set("lang", lang, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

