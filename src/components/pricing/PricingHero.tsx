import type { AppDictionary, AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function PricingHero({
  dictionary,
  locale,
}: {
  dictionary: AppDictionary;
  locale: AppLocale;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_45%),#0B1220] px-6 py-14">
      <div className="mx-auto max-w-4xl">
        <div className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">
          {dictionary.common.pricing}
        </div>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
          {dictionary.pricing.title}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-white/68 md:text-lg">
          {dictionary.pricing.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <LocalizedLink
            locale={locale}
            href="/gen-invest/irm09"
            className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15"
          >
            {dictionary.common.getStarted}
          </LocalizedLink>

          <LocalizedLink
            locale={locale}
            href="/organizations"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/75 hover:bg-white/10"
          >
            {dictionary.common.organizations}
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}

