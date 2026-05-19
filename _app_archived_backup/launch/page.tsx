import { redirect } from "next/navigation";
import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { resolvePostLoginPath } from "@/server/routing/resolvePostLoginPath";
import { DEFAULT_LOCALE, isAppLocale } from "@/i18n/routing";
import { resolveLocaleFromLanguage } from "@/i18n/resolveLocale";
import { getOrCreateUserSettings } from "@/server/repositories/settingsRepository";

export default async function LaunchPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const redirectParam =
    typeof params.redirect === "string" ? params.redirect : undefined;

  if (redirectParam && redirectParam.startsWith("/")) {
    redirect(redirectParam);
  }

  const settings = await getOrCreateUserSettings(user.id);

  const localeParam =
    typeof params.locale === "string" && isAppLocale(params.locale)
      ? params.locale
      : resolveLocaleFromLanguage(settings.language ?? "English") ?? DEFAULT_LOCALE;

  const target = await resolvePostLoginPath(user.id, localeParam);

  redirect(target);
}

