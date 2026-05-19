import type { AppLocale } from "./types";
import { DEFAULT_LOCALE, isAppLocale } from "./routing";

export function resolveLocaleFromLanguage(language?: string | null): AppLocale {
  switch (language) {
    case "Deutsch":
      return "de";
    case "中文":
      return "zh";
    case "English":
    default:
      return "en";
  }
}

export function normalizeLocale(value?: string | null): AppLocale {
  if (value && isAppLocale(value)) {
    return value;
  }
  return DEFAULT_LOCALE;
}

