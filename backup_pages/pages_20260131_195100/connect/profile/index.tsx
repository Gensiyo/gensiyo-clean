import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function ProfilePage() {
  const { t } = useTranslation(["community", "common"]);

  return (
    <>
      <Head>
        <title>{t("profile.title", "Profile")} | Gensiyo</title>
        <meta
          name="description"
          content={t("profile.subtitle", "Your public profile and signals")}
        />
      </Head>

      <section className="bg-white dark:bg-slate-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100">
            {t("profile.title", "Profile")}
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            {t("profile.subtitle", "Your public profile and signals")}
          </p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800">
              <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {t("profile.sections.basic", "Basic Info")}
              </h2>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                {t("profile.placeholder.basic", "Display name, bio, links …")}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800">
              <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {t("profile.sections.mirror", "Mirror Signals")}
              </h2>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                {t("profile.placeholder.mirror", "Share selected insights and badges.")}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-800">
              <h2 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {t("profile.sections.activity", "Activity")}
              </h2>
              <p className="text-sm text-gray-700 dark:text-gray-200">
                {t("profile.placeholder.activity", "Recent posts and contributions.")}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Link href="/connect/community" className="underline hover:text-blue-600">
              {t("tabs.public", "Public Feed")}
            </Link>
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

