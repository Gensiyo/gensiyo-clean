// src/pages/billing.tsx
import Head from "next/head";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "react-i18next";

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "zh", ["billing", "common", "footer"])),
    },
  };
};

export default function BillingPage() {
  const { t } = useTranslation(["billing"]);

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

        {/* Plan & Actions */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("plan.title")}</h2>
          <p className="mt-1 text-gray-600">{t("plan.subtitle")}</p>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{t("plan.current")}</p>
              <p className="font-semibold text-gray-900">Pro · Yearly</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{t("plan.nextBill")}</p>
              <p className="font-semibold text-gray-900">2026-01-01 · $192</p>
            </div>
            <div className="rounded-xl border border-gray-200 p-5">
              <p className="text-sm text-gray-500">{t("plan.status")}</p>
              <p className="font-semibold text-green-600">{t("plan.active")}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <a href="/pricing" className="px-5 py-3 rounded-xl border text-gray-700 hover:bg-gray-50">{t("plan.change")}</a>
            <button className="px-5 py-3 rounded-xl bg-gray-900 text-white hover:bg-black">{t("plan.cancel")}</button>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("payment.title")}</h2>
          <p className="mt-1 text-gray-600">{t("payment.subtitle")}</p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
              <div>
                <p className="font-semibold text-gray-900">Visa •••• 4242</p>
                <p className="text-sm text-gray-600">{t("payment.default")}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-2 rounded-lg border hover:bg-gray-50">{t("payment.setDefault")}</button>
                <button className="px-3 py-2 rounded-lg border hover:bg-gray-50">{t("payment.remove")}</button>
              </div>
            </div>
            <button className="px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700">
              {t("payment.addMethod")}
            </button>
          </div>
        </section>

        {/* Billing Address & Tax */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("invoicing.title")}</h2>
          <p className="mt-1 text-gray-600">{t("invoicing.subtitle")}</p>

          <form className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("invoicing.company")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("invoicing.taxId")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-700 mb-1">{t("invoicing.address")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("invoicing.city")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-1">{t("invoicing.country")}</label>
              <input className="w-full rounded-xl border border-gray-300 px-3 py-2" />
            </div>
            <div className="md:col-span-2">
              <button type="button" className="px-6 py-3 rounded-xl bg-gray-900 text-white hover:bg-black">
                {t("invoicing.save")}
              </button>
            </div>
          </form>
        </section>

        {/* Invoices */}
        <section className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-bold text-gray-900">{t("invoices.title")}</h2>
          <p className="mt-1 text-gray-600">{t("invoices.subtitle")}</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-gray-600">
                  <th className="px-3 py-2">{t("invoices.th.date")}</th>
                  <th className="px-3 py-2">{t("invoices.th.desc")}</th>
                  <th className="px-3 py-2">{t("invoices.th.amount")}</th>
                  <th className="px-3 py-2">{t("invoices.th.action")}</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: "2025-01-01", desc: "Pro Yearly", amount: "$192", url: "#" },
                  { date: "2024-01-01", desc: "Pro Yearly", amount: "$192", url: "#" }
                ].map((row, i) => (
                  <tr key={i} className="bg-white rounded-xl shadow-sm">
                    <td className="px-3 py-3">{row.date}</td>
                    <td className="px-3 py-3">{row.desc}</td>
                    <td className="px-3 py-3">{row.amount}</td>
                    <td className="px-3 py-3">
                      <a href={row.url} className="text-blue-600 hover:underline">
                        {t("invoices.download")}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </>
  );
}

