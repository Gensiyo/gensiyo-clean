// src/lib/lang.ts
import { cookies, headers } from "next/headers";
import type { Lang } from "@/lib/mdx";

function normalizeLang(v?: string | null): Lang | null {
  if (v === "en" || v === "de" || v === "zh") return v;
  return null;
}

export async function getLangFromRequest(): Promise<Lang> {
  // 1) cookie 优先
  const c = await cookies();
  const fromCookie = normalizeLang(c.get("lang")?.value);
  if (fromCookie) return fromCookie;

  // 2) Accept-Language
  const accept = (await headers()).get("accept-language")?.toLowerCase() ?? "";
  if (accept.includes("de")) return "de";
  if (accept.includes("zh")) return "zh";
  return "en";
}

