import type { Metadata } from "next";
import { buildIRMPageData } from "@/server/contracts/buildIRMPageData";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import { getIrmLabels } from "@/i18n/moduleLabels";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getPageSeo } from "@/lib/seo/pageSeo";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { IRMScoreSummary } from "@/components/gen-invest/IRMScoreSummary";
import { IRMCombinedInsightCard } from "@/components/gen-invest/IRMCombinedInsightCard";
import { IRMScenarioComparison } from "@/components/gen-invest/IRMScenarioComparison";
import { IRMTemplateForm } from "@/components/gen-invest/IRMTemplateForm";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dictionary } = await getCurrentDictionary();
  const seo = getPageSeo(dictionary).irm;

  return buildPageMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: seo.path,
  });
}

export default async function IRM09Page({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const templateSlug =
    typeof params.template === "string" ? params.template : "career-decision";
  const resultId =
    typeof params.result === "string" ? params.result : undefined;

  const data = await buildIRMPageData({
    templateSlug,
    resultId,
  });

  const { dictionary } = await getCurrentDictionary();
  const labels = getIrmLabels(dictionary);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={data.template.title}
        subtitle={dictionary.irm.subtitle}
      />

      <Section
        title={dictionary.common.decision}
        description="Adjust the variables and map the structural shape of this choice."
      >
        <IRMTemplateForm
          template={data.template}
          labels={{
            submit: dictionary.common.submit,
            reset: dictionary.common.reset,
          }}
        />
      </Section>

      <Section
        title={dictionary.common.result}
        description="A structured reading of the current decision."
      >
        <IRMScoreSummary
          scoring={data.scoring}
          labels={{
            freedom: labels.futureFreedom,
            lockIn: labels.lockInRisk,
            fragility: labels.fragility,
          }}
        />
      </Section>

      <Section
        title={dictionary.irm.combinedInsight}
        description="Cross-reading decision structure, drivers, and capability."
      >
        <IRMCombinedInsightCard insight={data.combinedInsight} />
      </Section>

      <Section
        title={dictionary.irm.scenarioComparison}
        description="Compare the current path and an alternative path."
      >
        <IRMScenarioComparison
          scenarioComparison={data.scenarioComparison}
          labels={{
            currentPath: labels.currentPath,
            alternativePath: labels.alternativePath,
            freedom: labels.futureFreedom,
            lockIn: labels.lockInRisk,
            fragility: labels.fragility,
          }}
        />
      </Section>
    </main>
  );
}

