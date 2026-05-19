import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getSandboxAttemptById } from "@/server/repositories/sandboxRepository";
import { SANDBOX_CHALLENGES } from "@/lib/sandbox/challengeCatalog";
import { recommendNextFromChallenge } from "@/lib/sandbox/challengeRecommendations";
import { buildSandboxResultPageContract } from "@/lib/contracts/sandboxResultPage";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { mergeSandboxChallengeContent } from "@/lib/sandbox/mergeChallengeContent";

export async function buildSandboxResultPageData({
  attemptId,
}: {
  attemptId: string;
}) {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const { locale } = await getCurrentDictionary();

  const attempt = await getSandboxAttemptById(attemptId);

  if (!attempt) {
    throw new Error(`Sandbox attempt not found: ${attemptId}`);
  }

  const rawChallenge = SANDBOX_CHALLENGES.find(
    (item) => item.slug === attempt.challengeSlug,
  );

  if (!rawChallenge) {
    throw new Error(`Challenge not found for slug: ${attempt.challengeSlug}`);
  }

  const challenge = mergeSandboxChallengeContent(locale, rawChallenge);

  const result = attempt.resultJson as any;
  const nextChallenges = recommendNextFromChallenge(challenge.slug).map((item) =>
    mergeSandboxChallengeContent(locale, item),
  );

  return buildSandboxResultPageContract({
    challenge,
    result,
    nextChallenges,
  });
}

