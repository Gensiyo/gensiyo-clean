import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function AppHubLatestDecision({
  item,
  emptyText,
  labels,
  locale,
}: {
  item?: {
    id: string;
    title: string;
    templateSlug: string;
    futureFreedom: number;
    lockInRisk: number;
    fragility: number;
    href: string;
  };
  emptyText: string;
  labels: {
    latestDecision: string;
    freedom: string;
    lockIn: string;
    fragility: string;
  };
  locale: AppLocale;
}) {
  if (!item) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <LocalizedLink locale={locale} href={item.href}>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10">
        <div className="text-sm text-white/45">{labels.latestDecision}</div>
        <div className="mt-2 text-lg font-medium text-white">{item.title}</div>
        <div className="mt-1 text-sm text-white/45">{item.templateSlug}</div>

        <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
          <div>
            <div className="text-white/40">{labels.freedom}</div>
            <div className="mt-1 text-white">{item.futureFreedom.toFixed(1)}</div>
          </div>
          <div>
            <div className="text-white/40">{labels.lockIn}</div>
            <div className="mt-1 text-white">{item.lockInRisk.toFixed(1)}</div>
          </div>
          <div>
            <div className="text-white/40">{labels.fragility}</div>
            <div className="mt-1 text-white">{item.fragility.toFixed(1)}</div>
          </div>
        </div>
      </div>
    </LocalizedLink>
  );
}

