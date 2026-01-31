import Head from "next/head";
import type { GetStaticProps } from "next";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { withI18nGSP } from "@/lib/withI18n";

export default function MirrorBetaHome() {
  const { t } = useTranslation(["mirrorBeta", "common", "footer"]);

  const features: { icon: string; title: string; desc: string }[] = [
    {
      icon: "🧭",
      title: t("mirrorBeta:features.meta.title"),
      desc: t("mirrorBeta:features.meta.desc"),
    },
    {
      icon: "📊",
      title: t("mirrorBeta:features.dashboard.title"),
      desc: t("mirrorBeta:features.dashboard.desc"),
    },
    {
      icon: "🧩",
      title: t("mirrorBeta:features.path.title"),
      desc: t("mirrorBeta:features.path.desc"),
    },
    {
      icon: "🤝",
      title: t("mirrorBeta:features.community.title"),
      desc: t("mirrorBeta:features.community.desc"),
    },
  ];

  return (
    <>
      <Head>
        <title>{t("mirrorBeta:title")} • Gensiyo</title>
        <meta name="description" content={t("mirrorBeta:subtitle") as string} />
      </Head>

      <section className="max-w-7xl mx-auto px-4 py-10 space-y-12">
        {/* Hero */}
        <section className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900/60 dark:to-slate-800/60 border border-gray-200/70 dark:border-slate-700 p-8 md:p-10">
          <div className="max-w-3xl">
            <div className="text-4xl mb-4">🧠</div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-50">
              {t("mirrorBeta:hero.heading")}
            </h1>
            <p className="mt-3 text-lg text-gray-700 dark:text-gray-300">
              {t("mirrorBeta:subtitle")}
            </p>
            <p className="mt-5 text-gray-700 dark:text-gray-300 leading-relaxed">
              {t("mirrorBeta:hero.pitch")}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/mirror/beta/today"
                className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-center font-medium"
              >
                {t("mirrorBeta:cta.startToday")}
              </Link>
              <Link
                href="/mirror"
                className="px-6 py-3 rounded-lg border border-gray-300 dark:border-slate-600 text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-800 transition text-center font-medium"
              >
                {t("mirrorBeta:cta.learnMirror")}
              </Link>
            </div>
          </div>
        </section>

        {/* Feature grid */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">
            {t("mirrorBeta:hero.experience")}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900 shadow-sm"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {f.title}
                </h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Slogan / Motivation */}
        <section className="rounded-xl border border-gray-200 dark:border-slate-700 p-6 bg-white dark:bg-slate-900">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
            {t("mirrorBeta:motivation.title")}
          </h3>
          <p className="text-gray-800 dark:text-gray-200 whitespace-pre-line">
            {t("mirrorBeta:motivation.body")}
          </p>
        </section>

        {/* Bottom CTA */}
        <section className="text-center">
          <Link
            href="/mirror/beta/today"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition text-center font-semibold"
          >
            <span>🎯</span>
            <span>{t("mirrorBeta:cta.startToday")}</span>
          </Link>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            {t("mirrorBeta:cta.note")}
          </p>
        </section>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP([
  "mirrorBeta",
  "common",
  "footer",
]);

