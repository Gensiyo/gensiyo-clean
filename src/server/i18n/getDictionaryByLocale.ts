import { dictionaries } from "@/i18n";
import { normalizeLocale } from "@/i18n/resolveLocale";
import type { AppLocale, AppDictionary } from "@/i18n/types";
import { withFallbackDictionary } from "@/i18n/fallbackDictionary";

export interface DictionaryByLocaleResult {
  locale: AppLocale;
  dictionary: AppDictionary;
}

export async function getDictionaryByLocale(
  localeInput?: string | null,
): Promise<DictionaryByLocaleResult> {
  const locale = normalizeLocale(localeInput);

  const fallback = dictionaries.en;
  const primary = dictionaries[locale];

  return {
    locale,
    dictionary:
      locale === "en"
        ? fallback
        : withFallbackDictionary(primary, fallback),
  };
}

