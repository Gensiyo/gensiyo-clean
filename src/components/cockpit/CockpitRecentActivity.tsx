import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function CockpitRecentActivity({
  items,
  emptyText,
  locale,
}: {
  items: Array<{
    id: string;
    type: "irm" | "mirror" | "sandbox" | "capability";
    title: string;
    subtitle?: string;
    createdAt: string;
    href?: string;
  }>;
  emptyText: string;
  locale: AppLocale;
}) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const content = (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
            <div className="flex items-center justify-between gap-3">
              <div className="font-medium text-white">{item.title}</div>
              <div className="text-xs text-white/35">{item.type}</div>
            </div>
            {item.subtitle ? (
              <div className="mt-1 text-sm text-white/55">{item.subtitle}</div>
            ) : null}
            <div className="mt-2 text-xs text-white/35">
              {new Date(item.createdAt).toLocaleString()}
            </div>
          </div>
        );

        return item.href ? (
          <LocalizedLink key={item.id} locale={locale} href={item.href}>
            {content}
          </LocalizedLink>
        ) : (
          <div key={item.id}>{content}</div>
        );
      })}
    </div>
  );
}

