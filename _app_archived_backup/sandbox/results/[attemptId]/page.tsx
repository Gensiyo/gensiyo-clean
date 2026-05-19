import type { Metadata } from "next";
import { buildSandboxResultPageData } from "@/server/contracts/buildSandboxResultPageData";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { getSandboxStepLabels } from "@/i18n/moduleLabels";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getPageSeo } from "@/lib/seo/pageSeo";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { SandboxResultCard } from "@/components/sandbox/SandboxResultCard";
import { SandboxNextChallenges } from "@/components/sandbox/SandboxNextChallenges";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dictionary } = await getCurrentDictionary();
  const seo = getPageSeo(dictionary).sandbox;

  return buildPageMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: seo.path,
  });
}

export default async function SandboxResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  const data = await buildSandboxResultPageData({ attemptId });
  const { dictionary } = await getCurrentDictionary();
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

