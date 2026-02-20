// src/lib/i18n/getLocale.ts
import { cookies, headers } from "next/headers";

export type Locale = "en" | "de" | "zh";
const COOKIE = "gensiyo_locale";
const SUPPORTED = new Set<Locale>(["en", "de", "zh"]);

function pickFromAcceptLanguage(header: string | null): Locale {
  const h = (header ?? "").toLowerCase();
  if (h.includes("de")) return "de";
  if (h.includes("zh")) return "zh";
  return "en";
}

export async function getLocale(): Promise<Locale> {
  const c = await cookies();
  const fromCookie = c.get(COOKIE)?.value;

  if (fromCookie && SUPPORTED.has(fromCookie as Locale)) {
    return fromCookie as Locale;
  }

  const h = await headers();
  return pickFromAcceptLanguage(h.get("accept-language"));
}

