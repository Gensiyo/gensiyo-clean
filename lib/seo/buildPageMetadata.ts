import type { Metadata } from "next";
import type { AppLocale } from "@/i18n/types";
import { APP_LOCALES } from "@/i18n/routing";

type BuildPageMetadataInput = {
  locale: AppLocale;
  title: string;
  description: string;
  path: string;
};

function toOgLocale(locale: AppLocale) {
  switch (locale) {
    case "de":
      return "de_DE";
    case "zh":
      return "zh_CN";
    case "en":
    default:
      return "en_US";
  }
}

function joinUrl(baseUrl: string, path: string) {
  if (!path.startsWith("/")) {
    return `${baseUrl}/${path}`;
  }
  return `${baseUrl}${path}`;
}

function stripLeadingLocale(path: string) {
  const segments = path.split("/").filter(Boolean);

  if (!segments.length) return "/";

  const [first, ...rest] = segments;

  if (APP_LOCALES.includes(first as AppLocale)) {
    return rest.length ? `/${rest.join("/")}` : "/";
  }

  return path;
}

export function buildPageMetadata({
  locale,
  title,
  description,
  path,
}: BuildPageMetadataInput): Metadata {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const basePath = stripLeadingLocale(cleanPath);

  const canonicalPath = `/${locale}${basePath === "/" ? "" : basePath}`;
  const canonicalUrl = joinUrl(baseUrl, canonicalPath);

  const languages = Object.fromEntries(
    APP_LOCALES.map((altLocale) => [
      altLocale,
      `/${altLocale}${basePath === "/" ? "" : basePath}`,
    ]),
  );

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "GENSIYO",
      locale: toOgLocale(locale),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

