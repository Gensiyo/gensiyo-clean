import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import {
  getLatestCapabilitySnapshotByUserId,
  getPreviousCapabilitySnapshotByUserId,
} from "@/server/repositories/capabilityRepository";
import { getLatestCockpitSnapshotByUserId } from "@/server/repositories/cockpitRepository";
import {
  getLatestIRMDecisionByUserId,
  listIRMDecisionsByUserId,
} from "@/server/repositories/irmRepository";
import { getLatestMirrorAssessmentByUserId } from "@/server/repositories/mirrorRepository";
import { getLatestSandboxAttemptByUserId } from "@/server/repositories/sandboxRepository";
import {
  buildCockpitPageContract,
  type CockpitRecentActivityItem,
  type CockpitLatestGrowthItem,
} from "@/lib/contracts/cockpitPage";

const EMPTY_VECTOR = {
  philosophicalReasoning: 2,
  structuredThinking: 2,
  decisionLogic: 2,
  evidenceInterpretation: 2,
  problemDecomposition: 2,
  strategicForesight: 2,
  counterfactualThinking: 2,
  collaboration: 2,
  execution: 2,
};

type CapabilityVector = typeof EMPTY_VECTOR;

function formatMirrorSummary(topDrivers: string[]) {
  if (!topDrivers.length) {
    return "No strong driver pattern detected yet.";
  }
  if (topDrivers.length === 1) {
    return `Current decisions may be shaped mainly by ${topDrivers[0]}.`;
  }
  return `Current decisions may be shaped mainly by ${topDrivers[0]} and ${topDrivers[1]}.`;
}

function computeLatestGrowth(
  current: CapabilityVector,
  previous?: CapabilityVector,
): CockpitLatestGrowthItem[] {
  if (!previous) return [];

  return (Object.keys(current) as Array<keyof CapabilityVector>)
    .map((key) => ({
      capability: key,
      delta: Number((current[key] - previous[key]).toFixed(2)),
    }))
    .filter((item) => item.delta > 0)
    .sort((a, b) => b.delta - a.delta)
    .slice(0, 3);
}

function sortRecentActivity(items: CockpitRecentActivityItem[]) {
  return [...items].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function buildCockpitPageData() {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const [latestCapability, capabilityHistory] = await Promise.all([
    getLatestCapabilitySnapshotByUserId(user.id),
    getPreviousCapabilitySnapshotByUserId(user.id),
  ]);

  const [latestCockpit, latestIRM, irmHistory, latestMirror, latestSandbox] =
    await Promise.all([
      getLatestCockpitSnapshotByUserId(user.id),
      getLatestIRMDecisionByUserId(user.id),
      listIRMDecisionsByUserId(user.id, 10),
      getLatestMirrorAssessmentByUserId(user.id),
      getLatestSandboxAttemptByUserId(user.id),
    ]);

  const currentVector =
    (latestCapability?.vectorJson as CapabilityVector | null) ?? EMPTY_VECTOR;

  const previousVector =
    capabilityHistory.length > 1
      ? (capabilityHistory[1]?.vectorJson as CapabilityVector | undefined)
      : undefined;

  const latestGrowthItems = computeLatestGrowth(currentVector, previousVector);

  const decisionHistory = irmHistory.map((item) => {
    const scoring = item.scoringJson as any;
    return {
      decisionId: item.id,
      title: item.title ?? item.templateSlug,
      futureFreedom: scoring?.futureFreedom?.score ?? 0,
      lockInRisk: scoring?.lockInRisk?.score ?? 0,
      fragility: scoring?.fragility?.score ?? 0,
      createdAt: item.createdAt.toISOString(),
    };
  });

  const currentDecision = latestIRM
    ? (() => {
        const scoring = latestIRM.scoringJson as any;
        return {
          id: latestIRM.id,
          title: latestIRM.title ?? latestIRM.templateSlug,
          futureFreedom: scoring?.futureFreedom?.score ?? 0,
          lockInRisk: scoring?.lockInRisk?.score ?? 0,
          fragility: scoring?.fragility?.score ?? 0,
        };
      })()
    : undefined;

  const latestMirrorData = latestMirror
    ? {
        topDrivers: (latestMirror.topDriversJson as string[]) ?? [],
        summary: formatMirrorSummary(
          ((latestMirror.topDriversJson as string[]) ?? []).slice(0, 3),
        ),
        href: `/mirror?result=${latestMirror.id}`,
      }
    : undefined;

  const recentActivity: CockpitRecentActivityItem[] = sortRecentActivity([
    ...(latestIRM
      ? [
          {
            id: `irm-${latestIRM.id}`,
            type: "irm" as const,
            title: latestIRM.title ?? "IRM Decision",
            subtitle: latestIRM.templateSlug,
            createdAt: latestIRM.createdAt.toISOString(),
            href: `/gen-invest/irm09?template=${latestIRM.templateSlug}&result=${latestIRM.id}`,
          },
        ]
      : []),
    ...(latestMirror
      ? [
          {
            id: `mirror-${latestMirror.id}`,
            type: "mirror" as const,
            title: "Mirror Assessment",
            subtitle: "Decision driver profile",
            createdAt: latestMirror.createdAt.toISOString(),
            href: `/mirror?result=${latestMirror.id}`,
          },
        ]
      : []),
    ...(latestSandbox
      ? [
          {
            id: `sandbox-${latestSandbox.id}`,
            type: "sandbox" as const,
            title: "Sandbox Challenge",
            subtitle: latestSandbox.challengeSlug,
            createdAt: latestSandbox.createdAt.toISOString(),
            href: `/sandbox/results/${latestSandbox.id}`,
          },
        ]
      : []),
    ...(latestCapability
      ? [
          {
            id: `cap-${latestCapability.id}`,
            type: "capability" as const,
            title: "Capability Snapshot",
            subtitle: `Cognitive Capital ${latestCapability.cognitiveCapital.toFixed(2)}`,
            createdAt: latestCapability.createdAt.toISOString(),
            href: "/cockpit",
          },
        ]
      : []),
  ]).slice(0, 8);

  const signals =
    (latestCockpit?.signalsJson as any) ?? {
      riskSignals: [],
      growthSignals: [],
      decisionAlerts: [],
      nextActions: [],
    };

  return buildCockpitPageContract({
    capability: currentVector,
    cognitiveCapitalScore: latestCapability?.cognitiveCapital ?? 2,
    signals,
    currentDecision,
    latestGrowth: latestGrowthItems.length
      ? {
          title: "Latest Growth",
          items: latestGrowthItems,
        }
      : undefined,
    latestMirror: latestMirrorData,
    decisionHistory,
    recentActivity,
  });
}

