import type { Metadata } from "next";
import { Section } from "@/components/shared/Section";
import { buildAppHubPageData } from "@/server/contracts/buildAppHubPageData";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { AppHubHero } from "@/components/apphub/AppHubHero";
import { AppHubLatestDecision } from "@/components/apphub/AppHubLatestDecision";
import { AppHubLatestMirror } from "@/components/apphub/AppHubLatestMirror";
import { AppHubLatestSandbox } from "@/components/apphub/AppHubLatestSandbox";
import { AppHubQuickActions } from "@/components/apphub/AppHubQuickActions";
import { AppHubContinueGrid } from "@/components/apphub/AppHubContinueGrid";
import { AppHubLatestSignals } from "@/components/apphub/AppHubLatestSignals";
import { AppHubRecentActivity } from "@/components/apphub/AppHubRecentActivity";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "appHub", `/${locale}/app`);
}

export default async function LocalizedAppHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const data = await buildAppHubPageData();
  const { dictionary } = await getDictionaryByLocale(locale);

  const metricLabels = {
    latestDecision: dictionary.common.latestDecision,
    freedom: dictionary.common.freedom,
    lockIn: dictionary.common.lockIn,
    fragility: dictionary.common.fragility,
  };

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <AppHubHero
        title={dictionary.appHub.title}
        subtitle={dictionary.appHub.subtitle}
        userDisplayName={data.header.userDisplayName}
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <Section
          title={dictionary.appHub.latestDecision}
          description="Your most recent real decision analysis."
        >
          <AppHubLatestDecision
            item={data.latestDecision}
            emptyText={dictionary.appHub.noLatestDecision}
            labels={metricLabels}
          />
        </Section>

        <Section
          title={dictionary.appHub.latestMirror}
          description="Your most recent decision driver profile."
        >
          <AppHubLatestMirror
            item={data.latestMirror}
            emptyText={dictionary.appHub.noLatestMirror}
            title={dictionary.common.latestMirror}
          />
        </Section>

        <Section
          title={dictionary.appHub.latestSandbox}
          description="Your most recent training activity."
        >
          <AppHubLatestSandbox
            item={data.latestSandbox}
            emptyText={dictionary.appHub.noLatestSandbox}
            title={dictionary.common.latestSandbox}
            cognitiveCapitalLabel={dictionary.common.cognitiveCapital}
          />
        </Section>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
        <Section
          title={dictionary.appHub.latestSignals}
          description="A quick view of your most recent risks, growth, and decision alerts."
        >
          <AppHubLatestSignals
            items={data.latestSignals}
            emptyText={dictionary.common.noSignalsYet}
            openCockpitLabel={dictionary.common.openCockpit}
          />
        </Section>

        <Section
          title={dictionary.appHub.recentActivity}
          description="A mini feed of your latest movement across the system."
        >
          <AppHubRecentActivity
            items={data.recentActivity}
            emptyText={dictionary.common.noRecentActivity}
          />
        </Section>
      </div>

      <Section
        title={dictionary.appHub.quickActions}
        description="Open the most important modules directly."
      >
        <AppHubQuickActions items={data.quickActions} />
      </Section>

      <Section
        title={dictionary.appHub.continueWork}
        description="Resume the latest thread across decisions, reflection, and training."
      >
        <AppHubContinueGrid items={data.continueItems} />
      </Section>
    </main>
  );
}

<AppHubLatestDecision
  item={data.latestDecision}
  emptyText={dictionary.appHub.noLatestDecision}
  labels={metricLabels}
  locale={locale}
/>

<AppHubLatestMirror
  item={data.latestMirror}
  emptyText={dictionary.appHub.noLatestMirror}
  title={dictionary.common.latestMirror}
  locale={locale}
/>

<AppHubLatestSandbox
  item={data.latestSandbox}
  emptyText={dictionary.appHub.noLatestSandbox}
  title={dictionary.common.latestSandbox}
  cognitiveCapitalLabel={dictionary.common.cognitiveCapital}
  locale={locale}
/>

<AppHubLatestSignals
  items={data.latestSignals}
  emptyText={dictionary.common.noSignalsYet}
  openCockpitLabel={dictionary.common.openCockpit}
  locale={locale}
/>

<AppHubRecentActivity
  items={data.recentActivity}
  emptyText={dictionary.common.noRecentActivity}
  locale={locale}
/>

<AppHubQuickActions
  items={data.quickActions}
  locale={locale}
/>

<AppHubContinueGrid
  items={data.continueItems}
  locale={locale}
/>
