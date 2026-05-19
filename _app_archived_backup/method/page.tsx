import { redirect } from "next/navigation";
import { getAuthContext } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";
import { resolveLocaleFromLanguage } from "@/i18n/resolveLocale";

export default async function MethodRedirectPage() {
  const auth = await getAuthContext();

  if (!auth.user) {
    redirect("/en/method");
  }

  await ensureUser(auth.user.id, {
    email: auth.user.email ?? null,
    name: auth.user.name ?? null,
  });

  const settings = await getOrCreateUserSettings(auth.user.id);
  const locale = resolveLocaleFromLanguage(settings.language);

  redirect(`/${locale}/method`);
}

