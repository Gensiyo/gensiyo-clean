// src/components/mirror/MirrorPath.tsx
import Link from "next/link";
import { useTranslation } from "react-i18next";

type TierKey = "alpha" | "beta" | "pro" | "enterprise";

const ICONS: Record<TierKey, string> = {
  alpha: "🪞",
  beta: "🎯",
  pro: "🤝",
  enterprise: "🏢",
};

export default function MirrorPath() {
  const { t } = useTranslation("mirror");

  // 读取标题/副标题/按钮
  const title = t("path.title");
  const subtitle = t("path.subtitle");
  const ctaView = t("path.cta.view", "View");

  // 依次渲染 Alpha → Beta → Pro → Enterprise
  const order: TierKey[] = ["alpha", "beta", "pro", "enterprise"];

  return (
    <section className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{subtitle}</p>
        </div>

        {/* 横向步骤（大屏） */}
        <div className="hidden md:grid grid-cols-4 gap-6 items-stretch">
          {order.map((key, idx) => {
            const name = t(`tiers.${key}.name`);
            const badge = t(`tiers.${key}.badge`);
            const desc = t(`tiers.${key}.desc`);
            const variantsBasic = t(`tiers.${key}.variants.basic`, "");
            const variantsPro = t(`tiers.${key}.variants.professional`, "");
            const variantsPremium = t(`tiers.${key}.variants.premium`, "");

            const href =
              key === "alpha"
                ? "/mirror/alpha"
                : key === "beta"
                ? "/mirror/beta"
                : key === "pro"
                ? "/mirror/pro"
                : "/mirror/enterprise";

            return (
              <div key={key} className="relative">
                {/* 连接线（非首列） */}
                {idx > 0 && (
                  <div
                    className="hidden md:block absolute -left-3 top-1/2 h-0.5 w-6 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-slate-700 dark:to-slate-600"
                    aria-hidden
                  />
                )}

                <div className="h-full rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div className="text-3xl">{ICONS[key]}</div>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 border">
                      {badge}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {name}
                  </h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-300">{desc}</p>

                  {/* Pro 的可选子层级（存在则显示） */}
                  {key === "pro" && (variantsBasic || variantsPro || variantsPremium) && (
                    <ul className="mt-3 space-y-1 text-sm text-gray-600 dark:text-gray-300">
                      {variantsBasic && <li>• {variantsBasic}</li>}
                      {variantsPro && <li>• {variantsPro}</li>}
                      {variantsPremium && <li>• {variantsPremium}</li>}
                    </ul>
                  )}

                  <div className="mt-4">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {ctaView}
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 纵向步骤（小屏） */}
        <div className="md:hidden space-y-4">
          {order.map((key, idx) => {
            const name = t(`tiers.${key}.name`);
            const badge = t(`tiers.${key}.badge`);
            const desc = t(`tiers.${key}.desc`);
            const variantsBasic = t(`tiers.${key}.variants.basic`, "");
            const variantsPro = t(`tiers.${key}.variants.professional`, "");
            const variantsPremium = t(`tiers.${key}.variants.premium`, "");

            const href =
              key === "alpha"
                ? "/mirror/alpha"
                : key === "beta"
                ? "/mirror/beta"
                : key === "pro"
                ? "/mirror/pro"
                : "/mirror/enterprise";

            return (
              <div key={key} className="relative">
                {/* 纵向连线（非首项） */}
                {idx > 0 && (
                  <div
                    className="absolute -top-2 left-5 w-0.5 h-2 bg-gradient-to-b from-gray-200 to-gray-300 dark:from-slate-700 dark:to-slate-600"
                    aria-hidden
                  />
                )}

                <div className="rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{ICONS[key]}</span>
                      <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                        {name}
                      </h3>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 border">
                      {badge}
                    </span>
                  </div>

                  <p className="mt-2 text-gray-600 dark:text-gray-300">{desc}</p>

                  {key === "pro" && (variantsBasic || variantsPro || variantsPremium) && (
                    <ul className="mt-3 space-y-1 text-sm text-gray-600 dark:text-gray-300">
                      {variantsBasic && <li>• {variantsBasic}</li>}
                      {variantsPro && <li>• {variantsPro}</li>}
                      {variantsPremium && <li>• {variantsPremium}</li>}
                    </ul>
                  )}

                  <div className="mt-4">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {ctaView}
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

