import type { AppLocale } from "@/i18n/types";
import { mirrorContentByLocale } from "@/i18n/content/mirror";
import { getMirrorQuestionContent } from "./mirrorQuestionI18n";

export function mergeMirrorQuestions<T extends Array<{
  id: string;
  prompt: string;
  hint?: string;
}>>(locale: AppLocale, questions: T): T {
  return questions.map((question) => {
    const translated = getMirrorQuestionContent(
      locale,
      mirrorContentByLocale,
      question.id,
    );

    if (!translated) return question;

    return {
      ...question,
      prompt: translated.prompt,
      hint: translated.hint ?? question.hint,
    };
  }) as T;
}

