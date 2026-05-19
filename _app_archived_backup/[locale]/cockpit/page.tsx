import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { CockpitCapabilityCard } from "@/components/cockpit/CockpitCapabilityCard";
import { CockpitDecisionCard } from "@/components/cockpit/CockpitDecisionCard";
import { CockpitSignalsPanel } from "@/components/cockpit/CockpitSignalsPanel";
import { CockpitHistoryList } from "@/components/cockpit/CockpitHistoryList";
import { CockpitRecentActivity } from "@/components/cockpit/CockpitRecentActivity";
import { CockpitLatestGrowth } from "@/components/cockpit/CockpitLatestGrowth";
import { CockpitLatestMirror } from "@/components/cockpit/CockpitLatestMirror";
import { buildCockpitPageData } from "@/server/contracts/buildCockpitPageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "cockpit", `/${locale}/cockpit`);
}

export default async function LocalizedCockpitPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const data = await buildCockpitPageData();
  const { dictionary } = await getDictionaryByLocale(locale);

  const metricLabels = {
    freedom: dictionary.common.freedom,
    lockIn: dictionary.common.lockIn,
    fragility: dictionary.common.fragility,
  };

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={dictionary.cockpit.title}
        subtitle={dictionary.cockpit.subtitle}
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Section
          title={dictionary.cockpit.capability}
          description="Your current capability vector and cognitive capital score."
        >
          <CockpitCapabilityCard capability={data.capability} />
        </Section>

        <Section
          title={dictionary.cockpit.currentDecision}
          description="Latest decision structure in strategic space."
        >
          <CockpitDecisionCard decision={data.currentDecision} />
        </Section>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Section
          title={dictionary.cockpit.latestGrowth}
          description="The most recent capability movement."
        >
          <CockpitLatestGrowth
            growth={data.latestGrowth}
            emptyText={dictionary.cockpit.noGrowthYet}
            title={dictionary.cockpit.latestGrowth}
          />
        </Section>

        <Section
          title={dictionary.cockpit.latestMirror}
          description="The most recent driver pattern affecting decisions."
        >
          <CockpitLatestMirror
            mirror={data.latestMirror}
            emptyText={dictionary.cockpit.noMirrorYet}
            title={dictionary.common.latestMirror}
          />
        </Section>
      </div>

      <Section
        title={dictionary.cockpit.signals}
        description="Risk signals, growth signals, and recommended actions."
      >
        <CockpitSignalsPanel signals={data.signals} />
      </Section>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <Section
          title={dictionary.cockpit.recentActivity}
          description="Your latest movement across decisions, reflection, and training."
        >
          <CockpitRecentActivity
            items={data.recentActivity}
            emptyText={dictionary.cockpit.noRecentActivity}
          />
        </Section>

        <Section
          title={dictionary.cockpit.decisionHistory}
          description="Track how your decisions are shaping long-term trajectory."
        >
          <CockpitHistoryList
            items={data.decisionHistory}
            emptyText={dictionary.cockpit.noDecisionHistory}
            labels={metricLabels}
          />
        </Section>
      </div>
    </main>
  );
}

