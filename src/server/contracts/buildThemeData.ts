import { getAuthContext } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";
import { normalizeTheme, resolveEffectiveTheme, type ThemeValue } from "@/lib/settings/theme";

export interface ThemeDataContract {
  selectedTheme: ThemeValue;
  effectiveTheme: "dark" | "light";
}

export async function buildThemeData(): Promise<ThemeDataContract> {
  const auth = await getAuthContext();

  if (!auth.user) {
    return {
      selectedTheme: "Dark",
      effectiveTheme: "dark",
    };
  }

  await ensureUser(auth.user.id, {
    email: auth.user.email ?? null,
    name: auth.user.name ?? null,
  });

  const settings = await getOrCreateUserSettings(auth.user.id);
  const selectedTheme = normalizeTheme(settings.theme);

  return {
    selectedTheme,
    effectiveTheme: resolveEffectiveTheme(selectedTheme),
  };
}

