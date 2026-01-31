// src/pages/account.tsx
import Head from "next/head";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "react-i18next";

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "zh", ["account", "common", "footer"])),
    },
  };
};

export default function AccountPage() {
  const { t } = useTranslation(["account"]);

  return (
    <>
      <Head>
        <title>{String(t("pageTitle"))}</title>
        <meta name="description" content={t("seo.description")!} />
      </Head>

      <section className="max-w-5xl mx-auto px-6 py-12 space-y-10">
        {/* Hero */}
        <section className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{t("hero.title")}</h1>
          <p className="text-gray-700">{t("hero.subtitle")}</p>
        </section>

        {/* Overview Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{t("overview.plan.label")}</p>
            <p className="text-lg font-semibold text-gray-900">{t("overview.plan.title")}</p>
            <p className="mt-1 text-sm text-gray-600">{t("overview.plan.desc")}</p>
            <a href="/billing" className="mt-3 inline-block text-blue-600 hover:underline">
              {t("overview.plan.cta")}
            </a>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{t("overview.usage.label")}</p>
            <p className="text-lg font-semibold text-gray-900">{t("overview.usage.title")}</p>
            <p className="mt-1 text-sm text-gray-600">{t("overview.usage.desc")}</p>
            <a href="/products" className="mt-3 inline-block text-blue-600 hover:underline">
              {t("overview.usage.cta")}
            </a>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">{t("overview.security.label")}</p>
            <p className="text-lg font-semibold text-gray-900">{t("overview.security.title")}</p>
            <p className="mt-1 text-sm text-gray-600">{t("overview.security.desc")}</p>
            <a href="#security" className="mt-3 inline-block text-blue-600 hover:underline">
              {t("overview.security.cta")}
            </a>
          </div>
        </section>

        {/* Profile */}
        <section id="profile" className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("profile.title")}</h2>
          <p className="mt-1 text-gray-600">{t("profile.subtitle")}</p>

          <form className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("profile.name")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("profile.email")}</label>
              <input type="email" className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">{t("profile.bio")}</label>
              <textarea rows={4} className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <button type="button" className="px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black">
                {t("profile.save")}
              </button>
            </div>
          </form>
        </section>

        {/* Security */}
        <section id="security" className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("security.title")}</h2>
          <p className="mt-1 text-gray-600">{t("security.subtitle")}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="font-semibold text-gray-900">{t("security.password.title")}</p>
              <p className="text-sm text-gray-600 mt-1">{t("security.password.desc")}</p>
              <button className="mt-3 px-4 py-2 rounded-lg border hover:bg-gray-50">{t("security.password.cta")}</button>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="font-semibold text-gray-900">{t("security.mfa.title")}</p>
              <p className="text-sm text-gray-600 mt-1">{t("security.mfa.desc")}</p>
              <button className="mt-3 px-4 py-2 rounded-lg border hover:bg-gray-50">{t("security.mfa.cta")}</button>
            </div>
          </div>
        </section>

        {/* Language & Region */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("language.title")}</h2>
          <p className="mt-1 text-gray-600">{t("language.subtitle")}</p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("language.lang")}</label>
              <select className="w-full rounded-xl border border-gray-300 px-3 py-2">
                <option>中文 (zh)</option>
                <option>English (en)</option>
                <option>Deutsch (de)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("language.timezone")}</label>
              <input placeholder="e.g., Asia/Shanghai" className="w-full rounded-xl border border-gray-300 px-3 py-2" />
            </div>
          </div>

          <button className="mt-4 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
            {t("language.save")}
          </button>
        </section>

        {/* Subscription Summary */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("subscription.title")}</h2>
          <p className="mt-1 text-gray-600">{t("subscription.subtitle")}</p>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{t("subscription.plan")}</p>
              <p className="font-semibold text-gray-900">Pro (Yearly)</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{t("subscription.status")}</p>
              <p className="font-semibold text-green-600">{t("subscription.active")}</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{t("subscription.renew")}</p>
              <p className="font-semibold text-gray-900">2026-01-01</p>
            </div>
          </div>

          <a href="/billing" className="mt-4 inline-block px-5 py-3 rounded-xl border text-gray-700 hover:bg-gray-50">
            {t("subscription.manage")}
          </a>
        </section>
      </section>
    </>
  );
}

