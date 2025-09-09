import Link from "next/link";
import { useTranslation } from "next-i18next";

export default function Footer() {
  const { t } = useTranslation("footer");

  const columns = t("columns", { returnObjects: true }) as {
    title: string;
    items: { label: string; href: string }[];
  }[];

  return (
    <footer className="border-t border-gray-200 bg-white/80 backdrop-blur mt-16">
      <div className="container py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-gray-900">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2">
              {col.items.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 hover:text-brand-600 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-200 mt-8 pt-6 text-center text-sm text-gray-500">
        <p>{t("brand.tagline")}</p>
        <p className="mt-1">© 2025 Gensiyo. All rights reserved.</p>
      </div>
    </footer>
  );
}

