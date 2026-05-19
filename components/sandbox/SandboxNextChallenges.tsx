import type { AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

type SandboxNextChallengesProps = {
  items: Array<{
    slug: string;
    title?: string;
  }>;
  emptyText: string;
  locale: AppLocale;
};

export function SandboxNextChallenges({
  items,
  emptyText,
  locale,
}: SandboxNextChallengesProps) {
  if (!items.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/45">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <LocalizedLink
          key={item.slug}
          locale={locale}
          href={`/sandbox/${item.slug}`}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
        >
          <div className="font-medium text-white">{item.title ?? item.slug}</div>
          <div className="mt-2 text-sm text-white/55">{item.slug}</div>
        </LocalizedLink>
      ))}
    </div>
  );
}

