// src/components/mirror/TierRoadmap.tsx
import { useTranslation } from "react-i18next";
import Link from "next/link";

export default function TierRoadmap() {
  const { t } = useTranslation("mirror");

  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-extrabold mb-3">{t("path.title")}</h1>
      <p className="text-gray-600 mb-10">{t("path.subtitle")}</p>

      <div className="space-y-8">
        {/* Alpha */}
        <div className="rounded-2xl border p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {t("tiers.alpha.name")} <span className="text-sm text-gray-500">({t("tiers.alpha.badge")})</span>
            </h2>
            <Link href="/mirror/alpha" className="text-blue-600 hover:underline">
              {t("path.cta.view")}
            </Link>
          </div>
          <p className="mt-2 text-gray-700">{t("tiers.alpha.desc")}</p>
          <p className="mt-2 text-gray-500">↓ {t("tiers.alpha.path")}</p>
        </div>

        {/* Beta */}
        <div className="rounded-2xl border p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {t("tiers.beta.name")} <span className="text-sm text-gray-500">({t("tiers.beta.badge")})</span>
            </h2>
            <Link href="/mirror/beta" className="text-blue-600 hover:underline">
              {t("path.cta.view")}
            </Link>
          </div>
          <p className="mt-2 text-gray-700">{t("tiers.beta.desc")}</p>
          <p className="mt-2 text-gray-500">↓ {t("tiers.beta.path")}</p>
        </div>

        {/* Pro */}
        <div className="rounded-2xl border p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {t("tiers.pro.name")} <span className="text-sm text-gray-500">({t("tiers.pro.badge")})</span>
            </h2>
            <Link href="/mirror/pro" className="text-blue-600 hover:underline">
              {t("path.cta.view")}
            </Link>
          </div>
          <p className="mt-2 text-gray-700">{t("tiers.pro.desc")}</p>
          <ul className="mt-3 ml-6 list-disc text-gray-700 space-y-1">
            <li>{t("tiers.pro.variants.basic")}</li>
            <li>{t("tiers.pro.variants.professional")}</li>
            <li>{t("tiers.pro.variants.premium")}</li>
          </ul>
        </div>

        {/* Enterprise */}
        <div className="rounded-2xl border p-6 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {t("tiers.enterprise.name")}{" "}
              <span className="text-sm text-gray-500">({t("tiers.enterprise.badge")})</span>
            </h2>
            <Link href="/mirror/enterprise" className="text-blue-600 hover:underline">
              {t("path.cta.view")}
            </Link>
          </div>
          <p className="mt-2 text-gray-700">{t("tiers.enterprise.desc")}</p>
          <p className="mt-2 text-gray-500">→ {t("tiers.enterprise.path")}</p>
        </div>
      </div>
    </section>
  );
}

