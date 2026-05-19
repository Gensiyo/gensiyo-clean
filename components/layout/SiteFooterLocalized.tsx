import type { AppDictionary, AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function SiteFooterLocalized({
  locale,
  dictionary,
}: {
  locale: AppLocale;
  dictionary: AppDictionary;
}) {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-white/55">
        <div>{dictionary.common.appName}</div>

        <div className="flex flex-wrap items-center gap-4">
          <LocalizedLink locale={locale} href="/method" className="hover:text-white">
            {dictionary.common.method}
          </LocalizedLink>
          <LocalizedLink locale={locale} href="/pricing" className="hover:text-white">
            {dictionary.common.pricing}
          </LocalizedLink>
          <LocalizedLink locale={locale} href="/account" className="hover:text-white">
            {dictionary.common.account}
          </LocalizedLink>
        </div>
      </div>
    </footer>
  );
}

