// src/lib/i18n/useAppLang.ts
"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/lang";

const KEY = "gensiyo_lang";

// 你支持的语言就这三种：zh / en / de
function normalize(raw: string | null | undefined): Lang {
  const s = (raw ?? "").toLowerCase();
  if (s.startsWith("zh")) return "zh";
  if (s.startsWith("de")) return "de";
  if (s.startsWith("en")) return "en";
  return "zh";
}

/**
 * 单一语言源（优先级）：
 * 1) localStorage[gensiyo_lang]（你的 LanguageSwitcher 设置它即可）
 * 2) <html lang="...">
 * 3) navigator.language
 * fallback: zh
 */
export function useAppLang(fallback: Lang = "zh") {
  const [lang, setLang] = useState<Lang>(fallback);

  useEffect(() => {
    try {
      const ls = typeof window !== "undefined" ? window.localStorage.getItem(KEY) : null;
      if (ls) return setLang(normalize(ls));

      const htmlLang = typeof document !== "undefined" ? document.documentElement.lang : "";
      if (htmlLang) return setLang(normalize(htmlLang));

      const nav = typeof navigator !== "undefined" ? navigator.language : "";
      if (nav) return setLang(normalize(nav));

      setLang(fallback);
    } catch {
      setLang(fallback);
    }
  }, [fallback]);

  return lang;
}

// 如果你需要在 LanguageSwitcher 里写入：
// window.localStorage.setItem("gensiyo_lang", "zh" | "en" | "de");

