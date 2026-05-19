import type { Metadata } from "next";
import { getDictionaryByLocale } from "@/server/i18n/getDictionaryByLocale";
import { buildPageMetadata } from "./buildPageMetadata";
import { getPageSeo } from "./pageSeo";
import type { PageSeoKey } from "./types";

export async function buildLocalizedPageMetadata(
  localeInput: string,
  pageKey: PageSeoKey,
  localizedPath: string,
): Promise<Metadata> {
  const { locale, dictionary } = await getDictionaryByLocale(localeInput);
  const seo = getPageSeo(dictionary)[pageKey];

  return buildPageMetadata({
    locale,
    title: seo.title,
    description: seo.description,
    path: localizedPath,
  });
}

