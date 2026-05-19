import type { AppLocale } from "@/i18n/types";
import type { SandboxPromptContentMap } from "@/lib/sandbox/sandboxPromptI18n";
import { sandboxPromptsEn } from "./en";
import { sandboxPromptsDe } from "./de";
import { sandboxPromptsZh } from "./zh";

export const sandboxPromptContentByLocale = {
  en: sandboxPromptsEn,
  de: sandboxPromptsDe,
  zh: sandboxPromptsZh,
} satisfies Record<AppLocale, SandboxPromptContentMap>;

