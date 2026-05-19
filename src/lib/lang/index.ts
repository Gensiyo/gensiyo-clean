// src/lib/lang/index.ts
// Shared types and utilities for trilingual support

export type Lang = "en" | "de" | "zh";
export const LANGS: Lang[] = ["en", "de", "zh"];

export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  de: "DE",
  zh: "中文",
};

export function isValidLang(l: unknown): l is Lang {
  return l === "en" || l === "de" || l === "zh";
}

export const DEFAULT_LANG: Lang = "zh";


