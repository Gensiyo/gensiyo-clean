// src/components/common/Footer.tsx
import Link from "next/link";
import { useTranslation } from "next-i18next";
import Logo from "./Logo";

interface FooterProps {
  variant?: "default" | "minimal" | "landing";
  showSocial?: boolean;
  className?: string;
}

type FooterItem = { label: string; href: string };
type FooterCol = { title: string; items: FooterItem[] };

const SOCIAL_LINKS = [
  { key: "x", labelKey: "social.x", href: "https://x.com/gensiyo", icon: <span>𝕏</span> },
  { key: "github", labelKey: "social.github", href: "https://github.com/gensiyo", icon: <span>GH</span> }
];

export default function Footer({
  variant = "default",
  showSocial = true,
  className = ""
}: FooterProps) {
  const { t } = useTranslation("common");

  // 读取 columns，并做数组兜底
  const columnsRaw = t("footer.columns", { returnObjects: true }) as unknown;
  const columns: FooterCol[] = Array.isArray(columnsRaw) ? (columnsRaw as FooterCol[]) : [];

  // —— Minimal 版本 —— //
  if (variant === "minimal") {
    return (
      <footer className={`bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Logo />
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {t("footer.legal")}
            </p>
          </div>
        </div>
      </footer>
    );
  }

  // —— Default / Landing —— //
  return (
    <footer className={`bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* 主体列 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* 品牌列 */}
          <div className="lg:col-span-2">
            <Logo />
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 max-w-sm">
              {t("footer.company_desc")}
            </p>

            {showSocial && (
              <div className="flex gap-4">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    aria-label={t(s.labelKey)}
                    title={t(s.labelKey)}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* 动态列 */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {columns.map((col, i) => (
              <div key={i}>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {(col.items ?? []).map((item, j) => (
                    <li key={j}>
                      <Link
                        href={item.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 底栏 */}
        <div className="border-t border-gray-200 dark:border-slate-700 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {t("footer.legal")}
            </p>
            {/* ✅ 底部只保留 RSS */}
            <div className="flex gap-6">
              <Link
                href="/rss"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors"
              >
                RSS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

