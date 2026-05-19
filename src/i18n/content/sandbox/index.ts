import type { AppLocale } from "@/i18n/types";
import type { SandboxChallengeContentMap } from "@/lib/sandbox/challengeCatalogI18n";
import { sandboxEn } from "./en";
import { sandboxDe } from "./de";
import { sandboxZh } from "./zh";

export const sandboxContentByLocale = {
  en: sandboxEn,
  de: sandboxDe,
  zh: sandboxZh,
} satisfies Record<AppLocale, SandboxChallengeContentMap>;

