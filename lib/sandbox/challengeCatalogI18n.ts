import type { AppLocale } from "@/i18n/types";
import { withFallbackContent } from "@/i18n/fallbackContent";

export interface SandboxChallengeContent {
  title: string;
  summary: string;
}

export type SandboxChallengeContentMap = Record<string, SandboxChallengeContent>;

export function getSandboxChallengeContent(
  locale: AppLocale,
  contentMap: Record<AppLocale, SandboxChallengeContentMap>,
  slug: string,
): SandboxChallengeContent | null {
  const fallback = contentMap.en?.[slug] ?? null;
  const primary = contentMap[locale]?.[slug] ?? null;

  return withFallbackContent(primary, fallback);
}

