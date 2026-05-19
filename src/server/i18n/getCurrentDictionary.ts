import { getAuthContext } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";
import { dictionaries } from "@/i18n";
import { resolveLocaleFromLanguage } from "@/i18n/resolveLocale";
import type { AppDictionary, AppLocale } from "@/i18n/types";

export interface CurrentDictionaryResult {
  locale: AppLocale;
  dictionary: AppDictionary;
}

export async function getCurrentDictionary(): Promise<CurrentDictionaryResult> {
  const auth = await getAuthContext();

  if (!auth.user) {
    return {
      locale: "en",
      dictionary: dictionaries.en,
    };
  }

  await ensureUser(auth.user.id, {
    email: auth.user.email ?? null,
    name: auth.user.name ?? null,
  });

  const settings = await getOrCreateUserSettings(auth.user.id);
  const locale = resolveLocaleFromLanguage(settings.language);

  return {
    locale,
    dictionary: dictionaries[locale],
  };
}

