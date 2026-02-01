"use client";

// src/components/common/Footer.tsx
import Link from "next/link";
import { useTranslation } from "react-i18next";
import Logo from "./Logo";

interface FooterProps {
  className?: string;
}

type TFunc = (key: string, defaultValue?: string) => string;

export default function Footer({ className }: FooterProps) {
  const { t: tRaw } = useTranslation();
  const t = tRaw as unknown as TFunc;

  const year = new Date().getFullYear();

  return (
    <footer
      className={[
        "border-t border-neutral-200/60 dark:border-neutral-800/60",
        "bg-white/60 dark:bg-neutral-950/30 backdrop-blur",
        "mt-16",
        className ?? "",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-3">
              <Logo size="sm" variant="default" priority />
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {t("footer.tagline", "Cognitive Infrastructure for a Fragmented World")}
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-500 max-w-md leading-relaxed">
              {t(
                "footer.description",
                "GENSIYO builds tools and language for clarity, responsibility, and long-term rational decision-making."
              )}
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <div className="text-xs font-semibold tracking-wide text-neutral-900 dark:text-neutral-100">
                {t("footer.sections.product", "Product")}
              </div>
              <Link className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100" href="/learn">
                {t("nav.learn", "Learn")}
              </Link>
              <Link className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100" href="/method">
                {t("nav.method", "Method")}
              </Link>
              <Link className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100" href="/mirror">
                {t("nav.mirror", "Mirror")}
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-xs font-semibold tracking-wide text-neutral-900 dark:text-neutral-100">
                {t("footer.sections.company", "Company")}
              </div>
              <Link className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100" href="/about">
                {t("nav.about", "About")}
              </Link>
              <Link className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100" href="/contact">
                {t("nav.contact", "Contact")}
              </Link>
              <Link className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100" href="/legal">
                {t("nav.legal", "Legal")}
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <div className="text-xs font-semibold tracking-wide text-neutral-900 dark:text-neutral-100">
                {t("footer.sections.social", "Social")}
              </div>
              {/* 如果你没有这些页面/外链，随时删掉 */}
              <a
                className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
              <a
                className="text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-neutral-200/60 dark:border-neutral-800/60 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-neutral-500 dark:text-neutral-500">
            © {year} GENSIYO. {t("footer.rights", "All rights reserved.")}
          </div>
          <div className="text-xs text-neutral-500 dark:text-neutral-500">
            {t("footer.note", "Built with long-term rationality.")}
          </div>
        </div>
      </div>
    </footer>
  );
}
