import type { Metadata } from "next";
import { buildSandboxChallengePageData } from "@/server/contracts/buildSandboxChallengePageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { getSandboxStepLabels } from "@/i18n/moduleLabels";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { SandboxChallengeForm } from "@/components/sandbox/SandboxChallengeForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildLocalizedPageMetadata(locale, "sandbox", `/${locale}/sandbox/${slug}`);
}

export default async function LocalizedSandboxChallengePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const data = await buildSandboxChallengePageData({ slug });
  const { dictionary } = await getDictionaryByLocale(locale);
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

