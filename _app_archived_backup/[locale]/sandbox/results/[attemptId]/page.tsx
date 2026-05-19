import type { Metadata } from "next";
import { buildSandboxResultPageData } from "@/server/contracts/buildSandboxResultPageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { getSandboxStepLabels } from "@/i18n/moduleLabels";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { SandboxResultCard } from "@/components/sandbox/SandboxResultCard";
import { SandboxNextChallenges } from "@/components/sandbox/SandboxNextChallenges";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; attemptId: string }>;
}): Promise<Metadata> {
  const { locale, attemptId } = await params;
  return buildLocalizedPageMetadata(
    locale,
    "sandbox",
    `/${locale}/sandbox/results/${attemptId}`,
  );
}

export default async function LocalizedSandboxResultPage({
  params,
}: {
  params: Promise<{ locale: string; attemptId: string }>;
}) {
  const { locale, attemptId } = await params;
  const data = await buildSandboxResultPageData({ attemptId });
  const { dictionary } = await getDictionaryByLocale(locale);
  const stepLabels = getSandboxStepLabels(dictionary);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={dictionary.sandboxModule.title}
        subtitle={dictionary.sandboxModule.subtitle}
      />

      <Section
        title={dictionary.sandboxModule.result}
        description="A structured reading of your challenge attempt."
      >
        <SandboxResultCard
          result={data.result}
          labels={{
            cognitiveCapital: dictionary.common.cognitiveCapital,
            capabilityShift: dictionary.sandboxModule.capabilityShift,
            ...stepLabels,
          }}
        />
      </Section>

      <Section
        title={dictionary.sandboxModule.nextChallenges}
        description="Suggested next challenges based on the current result."
      >
        <SandboxNextChallenges
          items={data.nextChallenges}
          emptyText={dictionary.common.noData}
        />
      </Section>
    </main>
  );
}

