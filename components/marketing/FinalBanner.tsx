"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";

export default function FinalBanner() {
  const { t } = useTranslation("home");
  return (
    <section className="text-center py-16">
      <div className="max-w-4xl mx-auto">
        <Image
          src="/assets/sections/final-cat.jpg"
          alt="Final Banner"
          width={800}
          height={400}
          className="mx-auto rounded-xl shadow-md"
        />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-8">
          {t("banner.cta")}
        </h2>
      </div>
    </section>
  );
}

