import type { AppLocale } from "@/i18n/types";
import { sandboxPromptContentByLocale } from "@/i18n/content/sandbox-prompts";
import { getSandboxPromptContent } from "./sandboxPromptI18n";

export function mergeSandboxPromptContent<T extends {
  slug: string;
  prompts?: {
    context: string;
    problemFraming: string;
    systemAnalysis: string;
    conceptDesign: string;
    reflection: string;
  };
}>(
  locale: AppLocale,
  challenge: T,
): T {
  const content = getSandboxPromptContent(
    locale,
    sandboxPromptContentByLocale,
    challenge.slug,
  );

  if (!content) return challenge;

  return {
    ...challenge,
    prompts: content.steps,
  };
}

