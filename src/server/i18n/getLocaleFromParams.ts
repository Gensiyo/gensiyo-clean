import { normalizeLocale } from "@/i18n/resolveLocale";
import type { AppLocale } from "@/i18n/types";

export async function getLocaleFromParams(
  params?: Promise<Record<string, string | string[] | undefined>> | Record<string, string | string[] | undefined>,
): Promise<AppLocale> {
  const resolved = params instanceof Promise ? await params : params;
  const raw = typeof resolved?.locale === "string" ? resolved.locale : undefined;
  return normalizeLocale(raw);
}

