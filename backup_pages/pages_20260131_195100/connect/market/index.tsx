import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function MarketPage() {
  const { t } = useTranslation(["community", "common"]);

  return (
    <>
      <Head>
        <title>{t("market.title", "Market")} | Gensiyo</title>
        <meta
          name="description"
          content={t("market.subtitle", "Cognitive tools and resources marketplace")}
        />
      </Head>

      <section className="bg-white dark:bg-slate-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100">
            {t("market.title", "Market")}
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            {t("market.subtitle", "Cognitive tools and resources marketplace")}
          </p>

          <div className="mt-8 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800">
            <p className="text-sm text-gray-700 dark:text-gray-200">
              {t(
                "market.placeholder",
                "Browse templates, playbooks, datasets, and coaching packs. Coming soon."
              )}
            </p>

            <div className="mt-6">
              <Link href="/connect/community" className="underline hover:text-blue-600">
                {t("tabs.public", "Public Feed")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["community", "common"])),
    },
  };
}

