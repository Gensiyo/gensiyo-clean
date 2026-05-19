import type { Metadata } from "next";
import { buildMirrorPageData } from "@/server/contracts/buildMirrorPageData";
import { buildMirrorFormPageData } from "@/server/contracts/buildMirrorFormPageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { getMirrorDriverLabels } from "@/i18n/moduleLabels";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { MirrorDriversCard } from "@/components/mirror/MirrorDriversCard";
import { MirrorSignalsCard } from "@/components/mirror/MirrorSignalsCard";
import { MirrorQuestionForm } from "@/components/mirror/MirrorQuestionForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "mirror", `/${locale}/mirror`);
}

export default async function LocalizedMirrorPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  const resolvedSearch = (await searchParams) ?? {};
  const resultId =
    typeof resolvedSearch.result === "string" ? resolvedSearch.result : undefined;

  const data = await buildMirrorPageData({ resultId });
  const formData = await buildMirrorFormPageData();
  const { dictionary } = await getDictionaryByLocale(locale);
  const labels = getMirrorDriverLabels(dictionary);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={dictionary.mirrorModule.title}
        subtitle={dictionary.mirrorModule.subtitle}
      />

      <Section
        title={dictionary.common.mirror}
        description="Answer a short set of questions to reveal current decision drivers."
      >
        <MirrorQuestionForm
          questions={formData.questions}
          labels={{
            submit: dictionary.common.submit,
            reset: dictionary.common.reset,
          }}
        />
      </Section>

      <Section
        title={dictionary.mirrorModule.topDrivers}
        description="The dominant internal patterns that may be shaping judgment."
      >
        <MirrorDriversCard
          scoring={data.scoring}
          labels={labels}
          emptyText={dictionary.mirrorModule.noResult}
        />
      </Section>

      <Section
        title={dictionary.mirrorModule.signals}
        description="Signals derived from the current driver profile."
      >
        <MirrorSignalsCard
          signals={data.signals}
          emptyText={dictionary.common.noSignalsYet}
        />
      </Section>
    </main>
  );
}

