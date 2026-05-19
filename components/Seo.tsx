// src/components/Seo.tsx
import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

type SeoProps = {
  /** i18n 命名空间，如 "home" | "about" | "pricing" */
  ns?: string;
  /** 文案 key（标题），如 "meta.title" 或 "title" */
  titleKey?: string;
  /** 文案 key（描述），如 "meta.description" 或 "hero.tagline" */
  descKey?: string;

  /** 站点名称后缀；默认从 i18n common:site.title 获取，兜底 "GENSIYO" */
  siteName?: string;

  /** 显式覆盖（跳过 i18n） */
  titleText?: string;
  descText?: string;

  /** 是否索引 */
  noindex?: boolean;

  /** 可选：指定 canonical，默认用 NEXT_PUBLIC_SITE_URL + asPath */
  canonicalUrl?: string;

  /** 额外开放图像（OG/Twitter） */
  ogImage?: string;
};

export default function Seo({
  ns,
  titleKey = "meta.title",
  descKey = "meta.description",
  siteName,
  titleText,
  descText,
  noindex = false,
  canonicalUrl,
  ogImage,
}: SeoProps) {
  const { locale, asPath } = useRouter();
  const { t } = useTranslation(ns ? [ns, "common"] : ["common"]);

  const resolvedSiteName =
    siteName || (t("common:site.title", { defaultValue: "GENSIYO" }) as string) || "GENSIYO";

  // 1) 标题：优先显式文本 -> i18n -> 兜底
  const rawTitle =
    titleText ||
    (ns ? (t(`${ns}:${titleKey}`, { defaultValue: "" }) as string) : "") ||
    (t(`common:${titleKey}`, { defaultValue: "" }) as string) ||
    "";

  const safeTitleBase = rawTitle && rawTitle.trim().length > 0 ? rawTitle.trim() : "Page";
  const fullTitle = `${safeTitleBase} • ${resolvedSiteName}`; // ✅ 单字符串

  // 2) 描述：优先显式文本 -> i18n -> 兜底
  const rawDesc =
    descText ||
    (ns ? (t(`${ns}:${descKey}`, { defaultValue: "" }) as string) : "") ||
    (t(`common:${descKey}`, { defaultValue: "" }) as string) ||
    "";

  const description = rawDesc && rawDesc.trim().length > 0 ? rawDesc.trim() : resolvedSiteName;

  // 3) Canonical
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";
  const canonical = (canonicalUrl || `${baseUrl}${asPath || "/"}`).replace(/\/+$/, "") || baseUrl;

  // 4) OG/Twitter 图片
  const finalOgImage = ogImage || `${baseUrl}/og-default.png`;

  return (
    <Head>
      {/* 基础 SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* 国际化（可选） */}
      {locale && <meta httpEquiv="content-language" content={locale} />}

      {/* Robots */}
      {noindex ? (
        <>
          <meta name="robots" content="noindex,nofollow" />
          <meta name="googlebot" content="noindex,nofollow" />
        </>
      ) : (
        <>
          <meta name="robots" content="index,follow" />
          <meta name="googlebot" content="index,follow" />
        </>
      )}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={resolvedSiteName} />
      <meta property="og:url" content={canonical} />
      {finalOgImage && <meta property="og:image" content={finalOgImage} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {finalOgImage && <meta name="twitter:image" content={finalOgImage} />}
    </Head>
  );
}

