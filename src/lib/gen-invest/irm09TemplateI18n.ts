import type { AppLocale } from "@/i18n/types";
import { withFallbackContent } from "@/i18n/fallbackContent";

export interface IRM09TemplateContent {
  title: string;
  summary: string;
  primaryVariables: Record<
    string,
    {
      label: string;
      hint?: string;
    }
  >;
}

export type IRM09TemplateContentMap = Record<string, IRM09TemplateContent>;

export function getIRM09TemplateContent(
  locale: AppLocale,
  contentMap: Record<AppLocale, IRM09TemplateContentMap>,
  templateSlug: string,
): IRM09TemplateContent | null {
  const fallback = contentMap.en?.[templateSlug] ?? null;
  const primary = contentMap[locale]?.[templateSlug] ?? null;

  return withFallbackContent(primary, fallback);
}

