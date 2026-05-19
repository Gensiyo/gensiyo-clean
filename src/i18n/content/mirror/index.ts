import type { AppLocale } from "@/i18n/types";
import type { MirrorQuestionContentMap } from "@/lib/mirror/mirrorQuestionI18n";
import { mirrorEn } from "./en";
import { mirrorDe } from "./de";
import { mirrorZh } from "./zh";

export const mirrorContentByLocale = {
  en: mirrorEn,
  de: mirrorDe,
  zh: mirrorZh,
} satisfies Record<AppLocale, MirrorQuestionContentMap>;

