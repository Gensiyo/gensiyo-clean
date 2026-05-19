import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function AppHubLatestSandbox({
  item,
  emptyText,
  title,
  cognitiveCapitalLabel,
  locale,
}: {
  item?: {
    id: string;
    challengeSlug: string;
    cognitiveCapital?: number;
    href: string;
  };
  emptyText: string;
  title: string;
  cognitiveCapitalLabel: string;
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
        <div className="text-sm text-white/45">{title}</div>
        <div className="mt-2 text-lg font-medium text-white">{item.challengeSlug}</div>
        {typeof item.cognitiveCapital === "number" ? (
          <div className="mt-4 text-sm text-white/60">
            {cognitiveCapitalLabel}:{" "}
            <span className="text-white">{item.cognitiveCapital.toFixed(2)}</span>
          </div>
        ) : null}
      </div>
    </LocalizedLink>
  );
}

