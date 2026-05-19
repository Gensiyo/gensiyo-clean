import type { AppLocale } from "@/i18n/types";
import { withFallbackContent } from "@/i18n/fallbackContent";

export interface MirrorQuestionContent {
  prompt: string;
  hint?: string;
}

export type MirrorQuestionContentMap = Record<string, MirrorQuestionContent>;

export function getMirrorQuestionContent(
  locale: AppLocale,
  contentMap: Record<AppLocale, MirrorQuestionContentMap>,
  questionId: string,
): MirrorQuestionContent | null {
  const fallback = contentMap.en?.[questionId] ?? null;
  const primary = contentMap[locale]?.[questionId] ?? null;

  return withFallbackContent(primary, fallback);
}

