import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClerkProvider } from "@clerk/nextjs";
import { APP_LOCALES, isAppLocale } from "@/i18n/routing";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildThemeData } from "@/server/contracts/buildThemeData";
import { gensiyoClerkAppearanceDark, gensiyoClerkAppearanceLight } from "@/lib/clerk/appearance";
import { SiteShell } from "@/components/layout/SiteShell";
import { ThemeShell } from "@/components/layout/ThemeShell";
import { SiteHeaderLocalized } from "@/components/layout/SiteHeaderLocalized";
import { SiteFooterLocalized } from "@/components/layout/SiteFooterLocalized";

export async function generateStaticParams() {
  return APP_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    return {};
  }

  const { dictionary } = await getDictionaryByLocale(locale);

  return {
    title: {
      default: dictionary.seo.siteTitle,
      template: `%s`,
    },
    description: dictionary.seo.siteDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(
        APP_LOCALES.map((altLocale) => [altLocale, `/${altLocale}`]),
      ),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isAppLocale(locale)) {
    notFound();
  }

  const { dictionary } = await getDictionaryByLocale(locale);
  const themeData = await buildThemeData();

  const clerkAppearance =
    themeData.effectiveTheme === "light"
      ? gensiyoClerkAppearanceLight
      : gensiyoClerkAppearanceDark;

  return (
    <ClerkProvider appearance={clerkAppearance}>
      <ThemeShell theme={themeData.effectiveTheme}>
        <SiteShell>
          <SiteHeaderLocalized locale={locale} dictionary={dictionary} />
          <div className="flex-1">{children}</div>
          <SiteFooterLocalized locale={locale} dictionary={dictionary} />
        </SiteShell>
      </ThemeShell>
    </ClerkProvider>
  );
}

