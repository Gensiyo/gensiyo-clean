import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function MyLabPage() {
  const { t } = useTranslation(["community", "common"]);

  return (
    <>
      <Head>
        <title>{t("mylab.title", "MyLab")} | Gensiyo</title>
        <meta
          name="description"
          content={t("mylab.subtitle", "Your personal cognitive workspace")}
        />
      </Head>

      <section className="bg-white dark:bg-slate-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100">
            {t("mylab.title", "MyLab")}
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            {t("mylab.subtitle", "Your personal cognitive workspace")}
          </p>

          <div className="mt-8 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800">
            <p className="text-sm text-gray-700 dark:text-gray-200">
              {t(
                "mylab.placeholder",
                "Here you can pin your tasks, reflections, playbooks and track your training progress."
              )}
            </p>

            <div className="mt-6 flex gap-3">
              <Link
                href="/connect/community"
                className="inline-flex items-center px-4 py-2 rounded-lg text-sm bg-gray-900 dark:bg-blue-600 text-white hover:bg-black dark:hover:bg-blue-700 transition"
              >
                {t("actions.readMore", "Read More")}
              </Link>
              <Link
                href="/mirror/beta"
                className="inline-flex items-center px-4 py-2 rounded-lg text-sm border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700 dark:text-gray-200 transition"
              >
                {t("mylab.goTraining", "Go to Training")}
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

