import type { AppLocale } from "@/i18n/types";
import { withFallbackContent } from "@/i18n/fallbackContent";

export interface SandboxPromptContent {
  steps: {
    context: string;
    problemFraming: string;
    systemAnalysis: string;
    conceptDesign: string;
    reflection: string;
  };
}

export type SandboxPromptContentMap = Record<string, SandboxPromptContent>;

export function getSandboxPromptContent(
  locale: AppLocale,
  contentMap: Record<AppLocale, SandboxPromptContentMap>,
  challengeSlug: string,
): SandboxPromptContent | null {
  const fallback = contentMap.en?.[challengeSlug] ?? null;
  const primary = contentMap[locale]?.[challengeSlug] ?? null;

  return withFallbackContent(primary, fallback);
}

