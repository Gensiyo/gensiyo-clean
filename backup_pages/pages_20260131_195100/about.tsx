import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next";
import { withI18nGSP } from "@/lib/withI18n";

const LANGUAGES = {
  en: "EN",
  zh: "中文",
  de: "DE",
} as const;

const AVAILABLE_LOCALES = ["en", "zh", "de"] as const;

export default function About() {
  const { t } = useTranslation(["about", "common", "footer"]);
  const router = useRouter();

  const currentLocale = (router.locale as keyof typeof LANGUAGES) || "en";
  const currentPath = router.asPath || "/about";
  const availableLocales =
    (router.locales as (keyof typeof LANGUAGES)[]) || (AVAILABLE_LOCALES as any);

  const corePoints = {
    humanAi: t("about:core.humanAi.points", { returnObjects: true }) as string[],
    decentralized: t("about:core.decentralized.points", { returnObjects: true }) as string[],
    vision: t("about:core.vision.points", { returnObjects: true }) as string[],
  };
  const realizePoints = t("about:realize.points", { returnObjects: true }) as string[];

  return (
    <>
      <Head>
        <title>
          {String(t("about:title", "About"))} • {String(t("site.title", "Gensiyo"))}
        </title>
        <meta
          name="description"
          content={String(t("about:hero.tagline", "Human–AI co-evolution"))}
        />
      </Head>

      <main className="max-w-7xl mx-auto px-4">
        <div className="flex justify-end pt-4">
          <nav
            aria-label={t("common:languages", "Languages")}
            className="flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 backdrop-blur p-1"
          >
            {availableLocales.map((lng) => (
              <Link
                key={lng}
                href={currentPath}
                locale={lng}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  currentLocale === lng
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
                }`}
              >
                {LANGUAGES[lng] || String(lng).toUpperCase()}
              </Link>
            ))}
          </nav>
        </div>

        <section className="py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-gray-50">
            {t("about:hero.heading")}
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            {t("about:hero.tagline")}
          </p>
        </section>

        <section className="py-12">
          <div className="prose prose-gray dark:prose-invert max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed">{t("about:mission.p1")}</p>
            <p className="text-lg leading-relaxed">{t("about:mission.p2")}</p>
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-gray-50">
            {t("about:core.title")}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                {t("about:core.humanAi.title")}
              </h3>
              <ul className="space-y-2">
                {(corePoints.humanAi || []).map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-blue-500"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Decentralized Innovation */}
            <div className="rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                {t("about:core.decentralized.title")}
              </h3>
              <ul className="space-y-2">
                {(corePoints.decentralized || []).map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-green-500"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
                {t("about:core.vision.title")}
              </h3>
              <ul className="space-y-2">
                {(corePoints.vision || []).map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-purple-500"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-gray-50">
            {t("about:realize.title")}
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-center mb-8 text-gray-700 dark:text-gray-300">
              {t("about:realize.intro")}
            </p>
            <ul className="space-y-4">
              {(realizePoints || []).map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-lg text-gray-800 dark:text-gray-200">
                  <span className="mt-1 inline-block h-3 w-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Vision (long form) */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900/40 rounded-2xl">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-gray-50">
              {t("about:vision.title")}
            </h2>
            <div className="space-y-6 text-gray-800 dark:text-gray-200">
              <p className="text-lg leading-relaxed">{t("about:vision.p1")}</p>
              <p className="text-lg leading-relaxed">{t("about:vision.p2")}</p>
              <p className="text-lg leading-relaxed">{t("about:vision.p3")}</p>
              <div className="text-center pt-8">
                <p className="text-xl font-semibold text-blue-600 dark:text-blue-400">
                  {t("about:vision.signature")}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export const getStaticProps: GetStaticProps = withI18nGSP(["about", "common", "footer"]);

