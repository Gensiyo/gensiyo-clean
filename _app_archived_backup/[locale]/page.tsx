import type { Metadata } from "next";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildPageMetadata } from "@/lib/seo/buildPageMetadata";
import { getPageSeo } from "@/lib/seo/pageSeo";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIRMEntry } from "@/components/home/HomeIRMEntry";
import { HomeDecisionWhy } from "@/components/home/HomeDecisionWhy";
import { HomeSystemOverview } from "@/components/home/HomeSystemOverview";
import { HomeSandbox } from "@/components/home/HomeSandbox";
import { HomePhilosophy } from "@/components/home/HomePhilosophy";
import { HomeArchitecture } from "@/components/home/HomeArchitecture";
import { HomeFinalCTA } from "@/components/home/HomeFinalCTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { locale: safeLocale, dictionary } = await getDictionaryByLocale(locale);
  const seo = getPageSeo(dictionary).home;

  return buildPageMetadata({
    locale: safeLocale,
    title: seo.title,
    description: seo.description,
    path: `/${safeLocale}`,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { dictionary } = await getDictionaryByLocale(locale);

  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8">
      <HomeHero dictionary={dictionary} />
      <HomeIRMEntry />
      <HomeDecisionWhy />
      <HomeSystemOverview />
      <HomeSandbox />
      <HomePhilosophy />
      <HomeArchitecture />
      <HomeFinalCTA />
    </main>
  );
}

