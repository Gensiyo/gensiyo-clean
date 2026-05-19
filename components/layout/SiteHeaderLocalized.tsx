import Link from "next/link";
import type { AppDictionary, AppLocale } from "@/i18n/types";
import { withLocale } from "@/i18n/links";
import { buildHeaderData } from "@/server/contracts/buildHeaderData";
import { AuthStatusLocalized } from "@/components/layout/AuthStatusLocalized";
import { LanguageSwitcherLocalized } from "@/components/layout/LanguageSwitcherLocalized";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { MobileNavLocalized } from "@/components/layout/MobileNavLocalized";

export async function SiteHeaderLocalized({
  locale,
  dictionary,
}: {
  locale: AppLocale;
  dictionary: AppDictionary;
}) {
  const data = await buildHeaderData();

  const navItems = [
    { href: withLocale(locale, "/"), label: dictionary.common.home, exact: true },
    { href: withLocale(locale, "/mirror"), label: dictionary.common.mirror },
    { href: withLocale(locale, "/gen-invest/irm09"), label: dictionary.common.genInvest },
    { href: withLocale(locale, "/sandbox"), label: dictionary.common.sandbox },
    { href: withLocale(locale, "/cockpit"), label: dictionary.common.cockpit },
    { href: withLocale(locale, "/method"), label: dictionary.common.method },
    { href: withLocale(locale, "/pricing"), label: dictionary.common.pricing },
    { href: withLocale(locale, "/organizations"), label: dictionary.common.organizations },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F1A]/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-6">
          <Link
            href={withLocale(locale, "/")}
            className="font-semibold tracking-[0.18em] text-white"
          >
            {dictionary.common.appName}
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/70 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <AuthStatusLocalized auth={data.auth} dictionary={dictionary} locale={locale} />
          <LanguageSwitcherLocalized
            currentLocale={locale}
            dictionary={dictionary}
          />
          <ThemeSwitcher
            theme={data.theme}
            label={data.themeLabel}
          />
        </div>

        <div className="lg:hidden">
          <MobileNavLocalized
            items={navItems}
            auth={data.auth}
            locale={locale}
            dictionary={dictionary}
            theme={data.theme}
            themeLabel={data.themeLabel}
          />
        </div>
      </div>
    </header>
  );
}

