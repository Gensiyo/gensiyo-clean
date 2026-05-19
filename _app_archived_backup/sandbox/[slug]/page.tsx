import type { Metadata } from "next";
import { buildSandboxChallengePageData } from "@/server/contracts/buildSandboxChallengePageData";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { getSandboxStepLabels } from "@/i18n/moduleLabels";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getPageSeo } from "@/lib/seo/pageSeo";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { SandboxChallengeForm } from "@/components/sandbox/SandboxChallengeForm";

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

export default async function SandboxChallengePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await buildSandboxChallengePageData({ slug });
  const { dictionary } = await getCurrentDictionary();
  const stepLabels = getSandboxStepLabels(dictionary);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={data.challenge.title ?? dictionary.sandboxModule.title}
        subtitle={data.challenge.summary ?? dictionary.sandboxModule.subtitle}
      />

      <Section
        title={dictionary.sandboxModule.challenge}
        description="Work through the prompts step by step."
      >
        <SandboxChallengeForm
          challenge={data.challenge}
          labels={{
            ...stepLabels,
            submit: dictionary.common.submit,
            reset: dictionary.common.reset,
          }}
        />
      </Section>
    </main>
  );
}

