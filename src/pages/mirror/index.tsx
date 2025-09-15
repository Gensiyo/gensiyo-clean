import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import MirrorPath from "@/components/mirror/MirrorPath";
import HeroBilingual from "@/components/HeroBilingual";
// ...
<HeroBilingual />

export default function MirrorIndex() {
  const { t } = useTranslation("mirror");

  return (
    <>
      <Head>
        <title>Gen-Cog Mirror™ | Gensiyo</title>
        <meta
          name="description"
          content={t("hero.subtitle", "看清你如何思考 → 训练更好地思考 → 用 AI 放大思考 → 让团队一起更聪明。")}
        />
      </Head>

      {/* ========== Hero ========== */}
      <section className="relative border-b bg-white dark:bg-slate-900 transition-colors duration-300">
        {/* 背景插图 */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="/assets/illustrations/gen-cog-mirror-hero.jpg"
            alt="Gen-Cog Mirror — Cognitive Growth"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-purple-700/15 to-slate-900/25" />
          <div className="absolute inset-0 bg-white/50 dark:bg-slate-900/50 backdrop-blur-[1px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
                🧠 {t("hero.title", "Gen-Cog Mirror™")}
              </h1>
              <p className="mt-5 text-gray-800 dark:text-gray-200 text-lg leading-relaxed">
                {t("hero.subtitle")}
              </p>
              <p className="mt-4 text-gray-700 dark:text-gray-300">
                {t("hero.welcome")}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/mirror/alpha"
                  className="inline-flex items-center px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  {t("hero.cta_start")}
                </Link>
                <Link
                  href="/mirror/mission"
                  className="inline-flex items-center px-5 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 dark:bg-slate-800 dark:border-slate-700 dark:hover:bg-slate-700 dark:text-gray-200 transition"
                >
                  {t("hero.cta_mission")}
                </Link>
              </div>
            </div>

            {/* 插图 */}
            <div className="relative w-full h-80 lg:h-96">
              <Image
                src="/assets/illustrations/gen-cog-mirror-hero.jpg"
                alt="Gen-Cog Mirror illustration"
                fill
                className="object-contain"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========== 三步引导 ========== */}
      <section className="bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {t("steps.title")}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {t("steps.subtitle")}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {["alpha", "beta", "pro"].map((key) => (
              <Link
                key={key}
                href={`/mirror/${key}`}
                className="group rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md hover:border-gray-300 dark:hover:border-slate-600 transition"
              >
                <div className="text-3xl">{t(`steps.${key}.icon`)}</div>
                <div className="mt-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {t(`steps.${key}.title`)}
                </div>
                <p className="mt-2 text-gray-600 dark:text-gray-300">
                  {t(`steps.${key}.desc`)}
                </p>
                <span className="mt-4 inline-flex items-center text-blue-600 dark:text-blue-400 group-hover:gap-1 transition">
                  {t("steps.learn_more")}
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 四版本卡片 ========== */}
      <section className="bg-gray-50 dark:bg-slate-950 border-t border-gray-200 dark:border-slate-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {t("versions.title")}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">{t("versions.subtitle")}</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            {["alpha", "beta", "pro", "enterprise"].map((key) => (
              <div
                key={key}
                className="rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md hover:border-gray-300 dark:hover:border-slate-600 transition flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {t(`versions.${key}.name`)}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 border">
                    {t(`versions.${key}.badge`)}
                  </span>
                </div>
                <p className="mt-3 text-gray-600 dark:text-gray-300 flex-1">
                  {t(`versions.${key}.desc`)}
                </p>
                <Link
                  href={`/mirror/${key}`}
                  className="mt-5 inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium bg-gray-900 dark:bg-blue-600 text-white hover:bg-black dark:hover:bg-blue-700 transition"
                >
                  {t(`versions.${key}.cta`)}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 路线图收尾 Section ========== */}
      <MirrorPath />  
      <section className="bg-gray-100 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            {t("roadmap.title")}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10">
            {t("roadmap.desc")}
          </p>

          <div className="relative w-full max-w-3xl mx-auto">
            <Image
              src="/assets/illustrations/mirror-roadmap.png"
              alt="Gen-Cog Mirror Product Roadmap"
              width={1200}
              height={700}
              className="rounded-lg shadow-lg object-contain w-full h-auto"
              priority={false}
            />
          </div>

          <div className="mt-8">
            <Link
              href="/mirror/alpha"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              {t("roadmap.cta")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// 服务端加载翻译
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["mirror", "common"])),
    },
  };
}


