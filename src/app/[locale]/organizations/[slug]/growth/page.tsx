import type { Metadata } from "next";
import { requireUser } from "@/server/auth";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { OrgHealthCards } from "@/components/org-growth/OrgHealthCards";
import { CapabilityVectorPanel } from "@/components/growth/CapabilityVectorPanel";
import { RecentEventsPanel } from "@/components/growth/RecentEventsPanel";
import { StructuralErrorsPanel } from "@/components/org-growth/StructuralErrorsPanel";
import { buildOrgGrowthPageData } from "@/server/contracts/buildOrgGrowthPageData";
import { buildLocalizedPageMetadata } from "@/lib/seo/buildLocalizedPageMetadata";
import { MilestonesPanel } from "@/components/growth/MilestonesPanel";
import { LearningsPanel } from "@/components/growth/LearningsPanel";
import { OrgGrowthTrendChart } from "@/components/org-growth/OrgGrowthTrendChart";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildLocalizedPageMetadata(
    locale,
    "appHub",
    `/${locale}/organizations/${slug}/growth`,
  );
}

export default async function OrgGrowthPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requireUser();

  const data = await buildOrgGrowthPageData({
    slug,
    userId: user.id,
  });

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title={data.header.organizationName}
        subtitle={data.header.subtitle}
      />

      <OrgHealthCards
        metrics={data.latest?.metrics ?? null}
        orgHealth={data.latest?.orgHealth ?? null}
      />

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <Section
          title="Capability Trend"
          description="Track how the organization’s core decision capabilities evolve over time."
        >
          <CapabilityVectorPanel vector={data.latest?.capabilityVector ?? null} />
        </Section>
        
        <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
  <Section
    title="Organization Trend"
    description="Track how decision quality, stability, alignment, and clarity evolve over time."
  >
   <OrgGrowthTrendChart
  timeline={data.timeline}
  events={data.recentEvents}
/> 
  </Section>

  <Section
    title="Structural Errors"
    description="Recurring patterns that may signal deeper organizational risk."
  >
    <StructuralErrorsPanel items={data.structuralErrors} />
  </Section>
</div>

        <Section
          title="Structural Errors"
          description="Recurring patterns that may signal deeper organizational risk."
        >
          <StructuralErrorsPanel items={data.structuralErrors} />
        </Section>
      </div>
      
       <div className="grid gap-6 xl:grid-cols-2">
  <Section
    title="Milestones"
    description="Key moments where organizational growth became visible."
  >
    <MilestonesPanel items={data.milestones} />
  </Section>
  
 <Section
  title="Capability Shape"
  description="The current organizational capability vector across core decision dimensions."
>
  <CapabilityVectorPanel vector={data.latest?.capabilityVector ?? null} />
</Section>
  <Section
    title="Learnings"
    description="Signals that show what the organization is learning from its decisions."
  >
    <LearningsPanel items={data.learnings} />
  </Section>
</div>

      <Section
        title="Recent Events"
        description="A timeline of recent organizational learning and decision events."
      >
        <RecentEventsPanel events={data.recentEvents} />
      </Section>
    </main>
  );
}

