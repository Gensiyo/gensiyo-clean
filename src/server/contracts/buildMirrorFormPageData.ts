import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { MIRROR_QUESTIONS } from "@/lib/mirror/mirrorQuestions";
import { mergeMirrorQuestions } from "@/lib/mirror/mergeMirrorQuestions";

export async function buildMirrorFormPageData() {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const { locale } = await getCurrentDictionary();
  const questions = mergeMirrorQuestions(locale, [...MIRROR_QUESTIONS]);

  return { questions };
}

