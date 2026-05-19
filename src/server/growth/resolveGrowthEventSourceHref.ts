import type { AppLocale } from "@/i18n/types";
import { withLocale } from "@/i18n/links";
import type { GrowthSourceType } from "@/lib/contracts/growth";

export function resolveGrowthEventSourceHref({
  locale,
  sourceType,
  sourceId,
  organizationSlug,
}: {
  locale: AppLocale;
  sourceType?: GrowthSourceType | string | null;
  sourceId?: string | null;
  organizationSlug?: string | null;
}) {
  if (!sourceType || !sourceId) {
    return null;
  }

  switch (sourceType) {
    case "mirror":
      return withLocale(locale, `/mirror?result=${sourceId}`);

    case "irm":
      return withLocale(locale, `/gen-invest/irm09?result=${sourceId}`);

    case "sandbox":
      return withLocale(locale, `/sandbox/results/${sourceId}`);

    case "replay":
      return withLocale(locale, `/replay/${sourceId}`);

    case "org-decision":
      return organizationSlug
        ? withLocale(locale, `/organizations/${organizationSlug}/decisions/${sourceId}`)
        : null;

    case "org-replay":
      return organizationSlug
        ? withLocale(locale, `/organizations/${organizationSlug}/replay/${sourceId}`)
        : null;

    case "org-workshop":
      return organizationSlug
        ? withLocale(locale, `/organizations/${organizationSlug}/workshops/${sourceId}`)
        : null;

    default:
      return null;
  }
}

export function resolveGrowthEventSourceLabel(
  sourceType?: GrowthSourceType | string | null,
) {
  switch (sourceType) {
    case "mirror":
      return "Open Mirror";
    case "irm":
      return "Open IRM";
    case "sandbox":
      return "Open Sandbox Result";
    case "replay":
      return "Open Replay";
    case "org-decision":
      return "Open Decision";
    case "org-replay":
      return "Open Org Replay";
    case "org-workshop":
      return "Open Workshop";
    default:
      return null;
  }
}

