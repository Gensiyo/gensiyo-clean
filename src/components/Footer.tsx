// src/components/Footer.tsx
import Link from "next/link";
import { useTranslation } from "next-i18next";

type NavLink = { label: string; href: string };
type Column = { title: string; items: NavLink[] };

export default function Footer() {
  const { t } = useTranslation("footer");

  // 先读 columns（新结构），如果不是数组，再尝试读 sections（旧结构）
  const columnsRaw = t("columns", { returnObjects: true }) as unknown;
  const sectionsRaw = t("sections", { returnObjects: true }) as unknown;

  const columns: Column[] = Array.isArray(columnsRaw)
    ? (columnsRaw as Column[])
    : Array.isArray(sectionsRaw)
    ? (sectionsRaw as Column[])
    : [];

  const tagline =
    (t("brand.tagline", { defaultValue: "" }) as string) || "";
  const rights =
    (t("allRights", { defaultValue: "All rights reserved." }) as string) ||
    "All rights reserved.";

  return (
    <footer className="border-t border-gray-200 bg-white/80 backdrop-blur mt-16">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {/* 左上角品牌文案（可选） */}
        {tagline && (
          <div className="col-span-2 sm:col-span-4 mb-2 text-sm text-gray-600">
            {tagline}
          </div>
        )}

        {/* 四列链接 */}
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-gray-900">{col.title}</p>
            <ul className="mt-3 space-y-2">
              {col.items?.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-2 text-center text-xs text-gray-500 pb-6">
        © {new Date().getFullYear()} Gensiyo. {rights}
      </div>
    </footer>
  );
}

