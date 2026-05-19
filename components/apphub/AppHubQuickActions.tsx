import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function AppHubQuickActions({
  items,
  locale,
}: {
  items: Array<{
    id: string;
    title: string;
    message: string;
    href: string;
  }>;
  locale: AppLocale;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <LocalizedLink
          key={item.id}
          locale={locale}
          href={item.href}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
        >
          <div className="font-medium text-white">{item.title}</div>
          <p className="mt-3 text-sm leading-6 text-white/60">{item.message}</p>
        </LocalizedLink>
      ))}
    </div>
  );
}

