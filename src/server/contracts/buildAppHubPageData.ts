import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { getLatestIRMDecisionByUserId } from "@/server/repositories/irmRepository";
import { getLatestMirrorAssessmentByUserId } from "@/server/repositories/mirrorRepository";
import { getLatestSandboxAttemptByUserId } from "@/server/repositories/sandboxRepository";
import { getLatestCapabilitySnapshotByUserId } from "@/server/repositories/capabilityRepository";
import { getLatestCockpitSnapshotByUserId } from "@/server/repositories/cockpitRepository";
import type { AppHubPageContract } from "@/lib/contracts/appHubPage";

function formatMirrorSummary(topDrivers: string[]) {
  if (!topDrivers.length) return "No strong driver pattern detected yet.";
  if (topDrivers.length === 1) {
    return `Your recent decisions may be shaped mainly by ${topDrivers[0]}.`;
  }
  return `Your recent decisions may be shaped mainly by ${topDrivers[0]} and ${topDrivers[1]}.`;
}

function sortByDateDesc<T extends { createdAt: string }>(items: T[]) {
  return [...items].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function buildAppHubPageData(): Promise<AppHubPageContract> {
  const user = await requireUser();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  const [
    latestDecision,
    latestMirror,
    latestSandbox,
    latestCapability,
    latestCockpit,
  ] = await Promise.all([
    getLatestIRMDecisionByUserId(user.id),
    getLatestMirrorAssessmentByUserId(user.id),
    getLatestSandboxAttemptByUserId(user.id),
    getLatestCapabilitySnapshotByUserId(user.id),
    getLatestCockpitSnapshotByUserId(user.id),
  ]);

  const latestDecisionCard = latestDecision
    ? (() => {
        const scoring = latestDecision.scoringJson as any;
        return {
          id: latestDecision.id,
          title: latestDecision.title ?? latestDecision.templateSlug,
          templateSlug: latestDecision.templateSlug,
          futureFreedom: scoring?.futureFreedom?.score ?? 0,
          lockInRisk: scoring?.lockInRisk?.score ?? 0,
          fragility: scoring?.fragility?.score ?? 0,
          href: `/gen-invest/irm09?template=${latestDecision.templateSlug}&result=${latestDecision.id}`,
        };
      })()
    : undefined;

  const latestMirrorCard = latestMirror
    ? {
        id: latestMirror.id,
        topDrivers: ((latestMirror.topDriversJson as string[]) ?? []).slice(0, 3),
        summary: formatMirrorSummary(
          ((latestMirror.topDriversJson as string[]) ?? []).slice(0, 3),
        ),
        href: `/mirror?result=${latestMirror.id}`,
      }
    : undefined;

  const latestSandboxCard = latestSandbox
    ? {
        id: latestSandbox.id,
        challengeSlug: latestSandbox.challengeSlug,
        cognitiveCapital: latestCapability?.cognitiveCapital,
        href: `/sandbox/results/${latestSandbox.id}`,
      }
    : undefined;

  const cockpitSignals = (latestCockpit?.signalsJson as any) ?? {
    riskSignals: [],
    growthSignals: [],
    decisionAlerts: [],
  };

  const latestSignals = [
    ...((cockpitSignals.riskSignals ?? []).map((item: any) => ({
      id: item.id,
      kind: "risk" as const,
      title: item.title,
      message: item.message,
      severity: item.severity,
    })) as AppHubPageContract["latestSignals"]),
    ...((cockpitSignals.growthSignals ?? []).map((item: any) => ({
      id: item.id,
      kind: "growth" as const,
      title: item.title,
      message: item.message,
      severity: item.severity,
    })) as AppHubPageContract["latestSignals"]),
    ...((cockpitSignals.decisionAlerts ?? []).map((item: any) => ({
      id: item.id,
      kind: "decision" as const,
      title: item.title,
      message: item.message,
      severity: item.severity,
    })) as AppHubPageContract["latestSignals"]),
  ].slice(0, 4);

  const recentActivity = sortByDateDesc([
    ...(latestDecision
      ? [
          {
            id: `irm-${latestDecision.id}`,
            type: "irm" as const,
            title: latestDecision.title ?? "IRM Decision",
            subtitle: latestDecision.templateSlug,
            createdAt: latestDecision.createdAt.toISOString(),
            href: `/gen-invest/irm09?template=${latestDecision.templateSlug}&result=${latestDecision.id}`,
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
            id: `capability-${latestCapability.id}`,
            type: "capability" as const,
            title: "Capability Snapshot",
            subtitle: `Cognitive Capital ${latestCapability.cognitiveCapital.toFixed(2)}`,
            createdAt: latestCapability.createdAt.toISOString(),
            href: "/cockpit",
          },
        ]
      : []),
  ]).slice(0, 6);

  const quickActions = [
    {
      id: "quick-irm",
      title: "Analyze a new decision",
      message: "Open IRM-09 and map a real choice into strategic space.",
      href: "/gen-invest/irm09",
    },
    {
      id: "quick-mirror",
      title: "Review your drivers",
      message: "Run a fresh Mirror assessment to see what may be shaping your judgment.",
      href: "/mirror",
    },
    {
      id: "quick-sandbox",
      title: "Train your reasoning",
      message: "Enter Sandbox and strengthen the capability behind better decisions.",
      href: "/sandbox",
    },
    {
      id: "quick-cockpit",
      title: "Open Cockpit",
      message: "View your latest trajectory, signals, and growth.",
      href: "/cockpit",
    },
  ];

  const continueItems = [
    ...(latestDecisionCard
      ? [
          {
            id: `continue-decision-${latestDecisionCard.id}`,
            title: "Continue latest decision",
            subtitle: latestDecisionCard.title,
            href: latestDecisionCard.href,
          },
        ]
      : []),
    ...(latestMirrorCard
      ? [
          {
            id: `continue-mirror-${latestMirrorCard.id}`,
            title: "Continue latest Mirror",
            subtitle: latestMirrorCard.topDrivers.join(", "),
            href: latestMirrorCard.href,
          },
        ]
      : []),
    ...(latestSandboxCard
      ? [
          {
            id: `continue-sandbox-${latestSandboxCard.id}`,
            title: "Continue latest Sandbox",
            subtitle: latestSandboxCard.challengeSlug,
            href: latestSandboxCard.href,
          },
        ]
      : []),
    {
      id: "continue-cockpit",
      title: "Open Cockpit",
      subtitle: "Review signals and trajectory",
      href: "/cockpit",
    },
  ];

  return {
    header: {
      title: "Your Personal Hub",
      subtitle: "Continue decisions, reflection, training, and trajectory from one place.",
      userDisplayName: user.name ?? user.email ?? "User",
    },
    latestDecision: latestDecisionCard,
    latestMirror: latestMirrorCard,
    latestSandbox: latestSandboxCard,
    latestSignals,
    recentActivity,
    quickActions,
    continueItems,
  };
}

