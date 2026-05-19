import type { AppDictionary, AppLocale } from "@/i18n/types";
import { LocalizedLink } from "@/components/shared/LocalizedLink";

export function HomeHero({
  dictionary,
  locale,
}: {
  dictionary: AppDictionary;
  locale: AppLocale;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_45%),#0B1220] px-6 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-300/80">
          {dictionary.common.appName}
        </p>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          {dictionary.home.heroTitle}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/68 md:text-lg">
          {dictionary.home.heroSubtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <LocalizedLink
            locale={locale}
            href="/gen-invest/irm09"
            className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15"
          >
            {dictionary.common.getStarted}
          </LocalizedLink>

          <LocalizedLink
            locale={locale}
            href="/sandbox"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/75 hover:bg-white/10"
          >
            {dictionary.common.sandbox}
          </LocalizedLink>
        </div>
      </div>
    </section>
  );
}

