import type { AppLocale } from "@/i18n/types";
import type { IRM09TemplateContentMap } from "@/lib/gen-invest/irm09TemplateI18n";
import { irmEn } from "./en";
import { irmDe } from "./de";
import { irmZh } from "./zh";

export const irmContentByLocale = {
  en: irmEn,
  de: irmDe,
  zh: irmZh,
} satisfies Record<AppLocale, IRM09TemplateContentMap>;

