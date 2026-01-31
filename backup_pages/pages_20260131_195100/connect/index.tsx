import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function ConnectDashboard() {
  const { t } = useTranslation(["connect","common"]);

  return (
    <>
      <Head>
        <title>{t("connect.title","Gen-Connect™ · 认知协作网络")} | Gensiyo</title>
      </Head>

      <section className="bg-white dark:bg-slate-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
            {t("connect.title","Gen-Connect™ · 认知协作网络")}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            {t("connect.subtitle","分享策略、匿名互评，构建集体智慧")}
          </p>

          <div className="grid md:grid-cols-4 gap-6 mt-10">
            <Link href="/connect/sparks" className="rounded-2xl border p-6 bg-white dark:bg-slate-800 dark:border-slate-700 hover:shadow-md">
              <div className="text-2xl">⚡</div>
              <div className="font-semibold mt-2">{t("sections.sparks.title","Sparks · 火花")}</div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{t("sections.sparks.desc","开放交流与主题讨论")}</p>
            </Link>

            <Link href="/connect/mylab" className="rounded-2xl border p-6 bg-white dark:bg-slate-800 dark:border-slate-700 hover:shadow-md">
              <div className="text-2xl">🧪</div>
              <div className="font-semibold mt-2">{t("sections.mylab.title","我的实验室")}</div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{t("sections.mylab.desc","私有协作空间/训练记录")}</p>
            </Link>

            <Link href="/connect/profile" className="rounded-2xl border p-6 bg-white dark:bg-slate-800 dark:border-slate-700 hover:shadow-md">
              <div className="text-2xl">👤</div>
              <div className="font-semibold mt-2">{t("sections.profile.title","个人画像")}</div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{t("sections.profile.desc","镜像快照/里程碑/可分享卡片")}</p>
            </Link>

            <Link href="/connect/market" className="rounded-2xl border p-6 bg-white dark:bg-slate-800 dark:border-slate-700 hover:shadow-md">
              <div className="text-2xl">🛒</div>
              <div className="font-semibold mt-2">{t("sections.market.title","认知市场")}</div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{t("sections.market.desc","模板、策略包与工具共享")}</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
export async function getStaticProps({ locale }: { locale: string }) {
  return { props: { ...(await serverSideTranslations(locale, ["connect","common"])) } };
}

