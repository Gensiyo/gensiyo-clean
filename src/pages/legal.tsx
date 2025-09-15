// src/pages/legal.tsx
import Head from "next/head";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "zh", ["legal", "common", "footer"])),
    },
  };
};

export default function LegalPage() {
  const { t } = useTranslation(["legal"]);

  return (
    <>
      <Head>
        <title>{String(t("pageTitle"))}</title>
        <meta name="description" content={t("seo.description")!} />
      </Head>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        <section>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t("hero.title")}
          </h1>
          <p className="mt-3 text-gray-700">{t("hero.subtitle")}</p>
        </section>

        {/* Terms of Service */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">{t("terms.title")}</h2>
          <p className="text-gray-700">{t("terms.intro")}</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-800">
            <li>{t("terms.points.0")}</li>
            <li>{t("terms.points.1")}</li>
            <li>{t("terms.points.2")}</li>
          </ul>
        </section>

        {/* Privacy Policy */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">{t("privacy.title")}</h2>
          <p className="text-gray-700">{t("privacy.intro")}</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-800">
            <li>{t("privacy.points.0")}</li>
            <li>{t("privacy.points.1")}</li>
            <li>{t("privacy.points.2")}</li>
          </ul>
        </section>

        {/* License */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900">{t("license.title")}</h2>
          <p className="text-gray-700">{t("license.intro")}</p>
          <ul className="list-disc pl-5 space-y-2 text-gray-800">
            <li>{t("license.points.0")}</li>
            <li>{t("license.points.1")}</li>
            <li>{t("license.points.2")}</li>
          </ul>
        </section>

        {/* Contact */}
        <section className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-lg font-semibold text-gray-900">{t("contact.title")}</h3>
          <p className="mt-1 text-gray-700">{t("contact.desc")}</p>
          <a href="/contact" className="mt-2 inline-block text-blue-600 hover:underline">
            {t("contact.link")}
          </a>
        </section>
      </main>
    </>
  );
}

