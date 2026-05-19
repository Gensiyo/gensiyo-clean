import Link from "next/link";
import { NavLink } from "@/components/layout/NavLink";
import { MobileNav } from "@/components/layout/MobileNav";
import { AuthStatus } from "@/components/layout/AuthStatus";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/layout/ThemeSwitcher";
import { buildHeaderData } from "@/server/contracts/buildHeaderData";
import { getCurrentDictionary } from "@/server/i18n/getCurrentDictionary";

export async function SiteHeader() {
  const data = await buildHeaderData();
  const { dictionary } = await getCurrentDictionary();

  const navItems = [
    { href: "/", label: dictionary.common.home, exact: true },
    { href: "/mirror", label: dictionary.common.mirror },
    { href: "/gen-invest", label: dictionary.common.genInvest },
    { href: "/sandbox", label: dictionary.common.sandbox },
    { href: "/cockpit", label: dictionary.common.cockpit },
    { href: "/method", label: dictionary.common.method },
    { href: "/pricing", label: dictionary.common.pricing },
    { href: "/organizations", label: dictionary.common.organizations },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F1A]/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="font-semibold tracking-[0.18em] text-white"
          >
            {dictionary.common.appName}
          </Link>

          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
                exact={item.exact}
              />
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <AuthStatus auth={data.auth} dictionary={dictionary} />
          <LanguageSwitcher
            language={data.language}
            label={data.languageLabel}
          />
          <ThemeSwitcher
            theme={data.theme}
            label={data.themeLabel}
          />
        </div>

        <div className="lg:hidden">
          <MobileNav
            items={navItems}
            auth={data.auth}
            language={data.language}
            languageLabel={data.languageLabel}
            theme={data.theme}
            themeLabel={data.themeLabel}
          />
        </div>
      </div>
    </header>
  );
}

