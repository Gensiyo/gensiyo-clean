import type { Metadata } from "next";
import { buildIRMPageData } from "@/server/contracts/buildIRMPageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { getIrmLabels } from "@/i18n/moduleLabels";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { IRMScoreSummary } from "@/components/gen-invest/IRMScoreSummary";
import { IRMCombinedInsightCard } from "@/components/gen-invest/IRMCombinedInsightCard";
import { IRMScenarioComparison } from "@/components/gen-invest/IRMScenarioComparison";
import { IRMTemplateForm } from "@/components/gen-invest/IRMTemplateForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "irm", `/${locale}/gen-invest/irm09`);
}

export default async function LocalizedIRMPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  const resolvedSearch = (await searchParams) ?? {};
  const templateSlug =
    typeof resolvedSearch.template === "string"
      ? resolvedSearch.template
      : "career-decision";
  const resultId =
    typeof resolvedSearch.result === "string" ? resolvedSearch.result : undefined;

  const data = await buildIRMPageData({
    templateSlug,
    resultId,
  });

  const { dictionary } = await getDictionaryByLocale(locale);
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

