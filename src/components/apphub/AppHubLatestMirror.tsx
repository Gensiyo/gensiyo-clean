import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function AppHubLatestMirror({
  item,
  emptyText,
  title,
  locale,
}: {
  item?: {
    id: string;
    topDrivers: string[];
    summary: string;
    href: string;
  };
  emptyText: string;
  title: string;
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
        <div className="mt-3 text-white/80">{item.summary}</div>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.topDrivers.map((driver) => (
            <span
              key={driver}
              className="rounded-md border border-white/10 px-2 py-1 text-xs text-white/45"
            >
              {driver}
            </span>
          ))}
        </div>
      </div>
    </LocalizedLink>
  );
}

