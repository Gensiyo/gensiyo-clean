import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { buildPersonalGrowthPageData } from "@/server/contracts/buildPersonalGrowthPageData";
import { GrowthMetricsCards } from "@/components/growth/GrowthMetricsCards";
import { PersonalGrowthTrendChart } from "@/components/growth/PersonalGrowthTrendChart";
import { CapabilityVectorPanel } from "@/components/growth/CapabilityVectorPanel";
import { RecentEventsPanel } from "@/components/growth/RecentEventsPanel";
import { MilestonesPanel } from "@/components/growth/MilestonesPanel";
import { LearningsPanel } from "@/components/growth/LearningsPanel";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildLocalizedPageMetadata(locale, "appHub", `/${locale}/growth`);
}

export default async function PersonalGrowthPage() {
  const data = await buildPersonalGrowthPageData();

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={data.header.title}
        subtitle={data.header.subtitle}
      />

      <GrowthMetricsCards metrics={data.latest?.metrics ?? null} />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Section
          title="Growth Trend"
          description="See how decision quality, stability, capability, and anti-fragility evolve over time."
        >
       <PersonalGrowthTrendChart
  timeline={data.timeline}
  events={data.recentEvents}
/>
       </Section>

        <Section
          title="Capability Shape"
          description="Your current capability vector across the core decision dimensions."
        >
          <CapabilityVectorPanel vector={data.latest?.capabilityVector ?? null} />
        </Section>
      </div>

     <div className="grid gap-6 xl:grid-cols-2">
  <Section
    title="Milestones"
    description="Key points where your growth became visible."
  >
    <MilestonesPanel items={data.milestones} />
  </Section>

  <Section
    title="Learnings"
    description="Signals that show what your recent decisions are teaching you."
  >
    <LearningsPanel items={data.learnings} />
  </Section>
</div>

       <Section
        title="Recent Events"
        description="A short timeline of the latest learning and decision events."
      >
        <RecentEventsPanel events={data.recentEvents} />
      </Section>
    </main>
  );
}

