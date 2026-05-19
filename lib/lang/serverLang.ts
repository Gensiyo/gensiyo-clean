// src/lib/lang/serverLang.ts
// Server-side only — reads lang from cookies or headers

import { cookies } from "next/headers";
import { Lang, isValidLang, DEFAULT_LANG } from "./index";

export function getServerLang(): Lang {
  try {
    const cookieStore = cookies();
    const raw = cookieStore.get("lang")?.value;
    return isValidLang(raw) ? raw : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

