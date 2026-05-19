import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { SANDBOX_CHALLENGES } from "@/lib/sandbox/challengeCatalog";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { mergeSandboxChallengeContent } from "@/lib/sandbox/mergeChallengeContent";
import { mergeSandboxPromptContent } from "@/lib/sandbox/mergeSandboxPromptContent";

export async function buildSandboxChallengePageData({
  slug,
}: {
  slug: string;
}) {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const { locale } = await getCurrentDictionary();

  const rawChallenge = SANDBOX_CHALLENGES.find((item) => item.slug === slug);

  if (!rawChallenge) {
    throw new Error(`Challenge not found: ${slug}`);
  }

  const translatedChallenge = mergeSandboxChallengeContent(locale, rawChallenge);
  const challenge = mergeSandboxPromptContent(locale, translatedChallenge);

  return { challenge };
}

