import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";
import type { AppLocale } from "@/i18n/types";
import { withLocale } from "@/i18n/links";

export async function resolvePostLoginPath(
  userId: string,
  locale: AppLocale,
) {
  const settings = await getOrCreateUserSettings(userId);

  const raw = settings.defaultEntry || "/app";

  return withLocale(locale, raw);
}

