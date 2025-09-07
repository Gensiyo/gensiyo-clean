// src/pages/contact.tsx
import Head from "next/head";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "zh", ["contact", "common", "footer"])),
    },
  };
};

export default function ContactPage() {
  const { t } = useTranslation(["contact"]);

  return (
    <>
      <Head>
        <title>{t("pageTitle")}</title>
        <meta name="description" content={t("seo.description")!} />
      </Head>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        {/* Hero */}
        <section>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t("hero.title")}
          </h1>
          <p className="mt-3 text-gray-700">{t("hero.subtitle")}</p>
        </section>

        {/* Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{t("cards.sales.label")}</p>
            <p className="text-lg font-semibold text-gray-900">{t("cards.sales.title")}</p>
            <p className="mt-1 text-sm text-gray-600">{t("cards.sales.desc")}</p>
            <a href="mailto:sales@gensiyo.com" className="mt-3 inline-block text-blue-600 hover:underline">
              sales@gensiyo.com
            </a>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{t("cards.support.label")}</p>
            <p className="text-lg font-semibold text-gray-900">{t("cards.support.title")}</p>
            <p className="mt-1 text-sm text-gray-600">{t("cards.support.desc")}</p>
            <a href="mailto:support@gensiyo.com" className="mt-3 inline-block text-blue-600 hover:underline">
              support@gensiyo.com
            </a>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{t("cards.press.label")}</p>
            <p className="text-lg font-semibold text-gray-900">{t("cards.press.title")}</p>
            <p className="mt-1 text-sm text-gray-600">{t("cards.press.desc")}</p>
            <a href="mailto:press@gensiyo.com" className="mt-3 inline-block text-blue-600 hover:underline">
              press@gensiyo.com
            </a>
          </div>
        </section>

        {/* Form */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("form.title")}</h2>
          <p className="mt-1 text-gray-600">{t("form.subtitle")}</p>

          <form className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="md:col-span-1">
              <label className="block text-sm text-gray-700 mb-1">{t("form.name")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm text-gray-700 mb-1">{t("form.email")}</label>
              <input type="email" className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">{t("form.topic")}</label>
              <select className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none">
                <option>{t("topics.sales")}</option>
                <option>{t("topics.support")}</option>
                <option>{t("topics.partnership")}</option>
                <option>{t("topics.press")}</option>
                <option>{t("topics.other")}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">{t("form.message")}</label>
              <textarea rows={5} className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <button type="button" className="w-full md:w-auto px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
                {t("form.submit")}
              </button>
              <p className="mt-2 text-xs text-gray-500">{t("form.notice")}</p>
            </div>
          </form>
        </section>
      </main>
    </>
  );
}

