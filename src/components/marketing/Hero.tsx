"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";




export default function Hero() {
  const { t } = useTranslation("home");
  return (
    <section className="relative text-center py-16">
      <div className="max-w-5xl mx-auto">
        <h1
          className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-50 mb-6"
          aria-label={t("hero.aria")}
        >
          <span>{t("hero.title.line1")}</span><br />
          <span className="text-blue-600">{t("hero.title.line2")}</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          {t("hero.subtitle")}
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
            {t("hero.cta.primary")}
          </button>
          <button className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
            {t("hero.cta.secondary")}
          </button>
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <Image
          src="/assets/sections/hero-section.jpg"
          alt={t("features.framework.alt")}
          width={900}
          height={500}
          className="rounded-xl shadow-lg"
          priority
        />
      </div>
    </section>
  );
}

