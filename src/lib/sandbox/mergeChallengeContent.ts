import type { AppLocale } from "@/i18n/types";
import { sandboxContentByLocale } from "@/i18n/content/sandbox";
import { getSandboxChallengeContent } from "./challengeCatalogI18n";

export function mergeSandboxChallengeContent<T extends {
  slug: string;
  title?: string;
  summary?: string;
}>(
  locale: AppLocale,
  challenge: T,
): T {
  const content = getSandboxChallengeContent(
    locale,
    sandboxContentByLocale,
    challenge.slug,
  );

  if (!content) return challenge;

  return {
    ...challenge,
    title: content.title,
    summary: content.summary,
  };
}

