// src/lib/lang.ts
import { cookies, headers } from "next/headers";

export type Lang = "en" | "de" | "zh";

const SUPPORTED: Lang[] = ["en", "de", "zh"];

function normalize(x: string | null | undefined): Lang | null {
  if (!x) return null;
  const v = x.toLowerCase();
  if (v.startsWith("zh")) return "zh";
  if (v.startsWith("de")) return "de";
  if (v.startsWith("en")) return "en";
  return null;
}

export async function getLangFromRequest(): Promise<Lang> {
  const c = await cookies();
  const h = await headers();

  // 1) cookie 优先
  const fromCookie = c.get("gensiyo_locale")?.value;
  const cookieLang = normalize(fromCookie);
  if (cookieLang) return cookieLang;

  // 2) accept-language 兜底
  const al = h.get("accept-language") || "";
  const first = al.split(",")[0]?.trim();
  const headerLang = normalize(first);

  return headerLang ?? "en";
}

export function isLang(x: string): x is Lang {
  return (SUPPORTED as string[]).includes(x);
}

