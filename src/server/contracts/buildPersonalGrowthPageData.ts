import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import {
  getLatestPersonalGrowthSnapshot,
  listPersonalGrowthSnapshots,
  listPersonalGrowthEvents,
} from "@/server/repositories/personalGrowthRepository";
import { derivePersonalMilestones } from "@/server/growth/derivePersonalMilestones";
import { derivePersonalLearnings } from "@/server/growth/derivePersonalLearnings";
import {
  resolveGrowthEventSourceHref,
  resolveGrowthEventSourceLabel,
} from "@/server/growth/resolveGrowthEventSourceHref";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";
import type { PersonalGrowthPageContract } from "@/lib/contracts/personalGrowthPage";

export async function buildPersonalGrowthPageData(): Promise<PersonalGrowthPageContract> {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const { locale } = await getCurrentDictionary();

  const latest = await getLatestPersonalGrowthSnapshot(user.id);
  const snapshots = await listPersonalGrowthSnapshots(user.id, { limit: 12 });
  const events = await listPersonalGrowthEvents(user.id, { limit: 12 });

  const timeline = snapshots.map((item) => ({
    timestamp: item.timestamp.toISOString(),
    metrics: item.metricsJson as any,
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
      }),
      sourceLabel: resolveGrowthEventSourceLabel(sourceType),
    };
  });

  return {
    header: {
      title: "Growth Timeline",
      subtitle: "Track how your decisions, learning, and capability evolve over time.",
      userDisplayName: user.name ?? user.email ?? null,
    },

    latest: latest
      ? {
          timestamp: latest.timestamp.toISOString(),
          metrics: latest.metricsJson as any,
          capabilityVector: latest.capabilityVectorJson as any,
        }
      : null,

    timeline,
    recentEvents,
    milestones: derivePersonalMilestones({
      timeline,
      events: recentEvents,
    }),
    learnings: derivePersonalLearnings({
      timeline,
      events: recentEvents,
    }),
  };
}

