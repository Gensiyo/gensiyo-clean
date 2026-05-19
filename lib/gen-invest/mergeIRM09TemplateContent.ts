import type { AppLocale } from "@/i18n/types";
import { irmContentByLocale } from "@/i18n/content/irm";
import { getIRM09TemplateContent } from "./irm09TemplateI18n";

export function mergeIRM09TemplateContent<T extends {
  slug: string;
  title: string;
  summary?: string;
  primaryVariables: Array<{
    key: string;
    label: string;
    hint?: string;
    defaultValue: number;
  }>;
}>(
  locale: AppLocale,
  template: T,
): T {
  const content = getIRM09TemplateContent(locale, irmContentByLocale, template.slug);

  if (!content) return template;

  return {
    ...template,
    title: content.title,
    summary: content.summary,
    primaryVariables: template.primaryVariables.map((variable) => {
      const translated = content.primaryVariables[variable.key];
      if (!translated) return variable;

      return {
        ...variable,
        label: translated.label,
        hint: translated.hint ?? variable.hint,
      };
    }),
  };
}

