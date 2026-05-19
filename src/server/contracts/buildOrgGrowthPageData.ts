import {
  getLatestOrgGrowthSnapshot,
  listOrgGrowthSnapshots,
  listOrgGrowthEvents,
} from "@/server/repositories/orgGrowthRepository";
import { getOrganizationBySlugForUser } from "@/server/repositories/organizationRepository";
import { deriveOrgMilestones } from "@/server/growth/deriveOrgMilestones";
import { deriveOrgLearnings } from "@/server/growth/deriveOrgLearnings";
import {
  resolveGrowthEventSourceHref,
  resolveGrowthEventSourceLabel,
} from "@/server/growth/resolveGrowthEventSourceHref";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import type { OrgGrowthPageContract } from "@/lib/contracts/orgGrowthPage";

export async function buildOrgGrowthPageData({
  slug,
  userId,
}: {
  slug: string;
  userId: string;
}): Promise<OrgGrowthPageContract> {
  const organization = await getOrganizationBySlugForUser({
    slug,
    userId,
  });

  if (!organization) {
    throw new Error(`Organization not found: ${slug}`);
  }

  const { locale } = await getCurrentDictionary();

  const latest = await getLatestOrgGrowthSnapshot(organization.id);
  const snapshots = await listOrgGrowthSnapshots(organization.id, { limit: 12 });
  const events = await listOrgGrowthEvents(organization.id, { limit: 12 });

  const timeline = snapshots.map((item) => ({
    timestamp: item.timestamp.toISOString(),
    metrics: item.metricsJson as any,
    orgHealth: item.orgHealthJson as any,
  }));

  const recentEvents = events.map((item) => {
    const payload = item.payloadJson as any;
    const sourceType = payload.sourceType ?? null;
    const sourceId = payload.sourceId ?? null;

    return {
      type: item.type,
      summary: payload.summary ?? payload.kind ?? item.type,
      timestamp: item.timestamp.toISOString(),
      sourceType,
      sourceId,
      sourceHref: resolveGrowthEventSourceHref({
        locale,
        sourceType,
        sourceId,
        organizationSlug: organization.slug ?? slug,
      }),
      sourceLabel: resolveGrowthEventSourceLabel(sourceType),
    };
  });

  const structuralErrors: OrgGrowthPageContract["structuralErrors"] = [];

  return {
    header: {
      title: "Organization Growth",
      subtitle: "Track how your organization improves decision quality over time.",
      organizationName: organization.name,
    },

    latest: latest
      ? {
          timestamp: latest.timestamp.toISOString(),
          metrics: latest.metricsJson as any,
          capabilityVector: latest.capabilityVectorJson as any,
          orgHealth: latest.orgHealthJson as any,
        }
      : null,

    timeline,
    recentEvents,
    structuralErrors,
    milestones: deriveOrgMilestones({
      timeline,
      events: recentEvents,
    }),
    learnings: deriveOrgLearnings({
      timeline,
      events: recentEvents,
      structuralErrors,
    }),
  };
}

