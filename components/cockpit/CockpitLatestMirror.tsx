import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function CockpitLatestMirror({
  mirror,
  emptyText,
  title,
  locale,
}: {
  mirror?: {
    topDrivers: string[];
    summary: string;
    href?: string;
  };
  emptyText: string;
  title: string;
  locale: AppLocale;
}) {
  if (!mirror) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  const content = (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
      <div className="text-sm text-white/45">{title}</div>
      <div className="mt-3 text-white/80">{mirror.summary}</div>

      <div className="mt-4 flex flex-wrap gap-2">
        {mirror.topDrivers.map((driver) => (
          <span
            key={driver}
            className="rounded-md border border-white/10 px-2 py-1 text-xs text-white/45"
          >
            {driver}
          </span>
        ))}
      </div>
    </div>
  );

  return mirror.href ? (
    <LocalizedLink locale={locale} href={mirror.href}>
      {content}
    </LocalizedLink>
  ) : (
    content
  );
}

