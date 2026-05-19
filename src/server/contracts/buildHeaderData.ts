import { getAuthContext } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";
import { normalizeTheme, type ThemeValue } from "@/lib/settings/theme";

export interface HeaderDataContract {
  auth: Awaited<ReturnType<typeof getAuthContext>>;
  language: "English" | "Deutsch" | "中文";
  languageLabel: string;
  theme: ThemeValue;
  themeLabel: string;
}

function toLanguageLabel(language: string) {
  switch (language) {
    case "Deutsch":
      return "DE";
    case "中文":
      return "ZH";
    case "English":
    default:
      return "EN";
  }
}

function toThemeLabel(theme: ThemeValue) {
  switch (theme) {
    case "Light":
      return "LT";
    case "System":
      return "SYS";
    case "Dark":
    default:
      return "DK";
  }
}

export async function buildHeaderData(): Promise<HeaderDataContract> {
  const auth = await getAuthContext();

  if (!auth.user) {
    return {
      auth,
      language: "English",
      languageLabel: "EN",
      theme: "Dark",
      themeLabel: "DK",
    };
  }

  await ensureUser(auth.user.id, {
    email: auth.user.email ?? null,
    name: auth.user.name ?? null,
  });

  const settings = await getOrCreateUserSettings(auth.user.id);
  const language =
    settings.language === "Deutsch" || settings.language === "中文"
      ? settings.language
      : "English";

  const theme = normalizeTheme(settings.theme);

  return {
    auth,
    language,
    languageLabel: toLanguageLabel(language),
    theme,
    themeLabel: toThemeLabel(theme),
  };
}

