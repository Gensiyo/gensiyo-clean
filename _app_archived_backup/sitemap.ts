import type { MetadataRoute } from "next";
import { APP_LOCALES } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const paths = [
    "",
    "/method",
    "/pricing",
    "/app",
    "/cockpit",
    "/mirror",
    "/gen-invest/irm09",
    "/account",
  ];

  return APP_LOCALES.flatMap((locale) =>
    paths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
    })),
  );
}

