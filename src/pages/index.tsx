import Head from "next/head";
import type { GetStaticProps } from "next";
import { useTranslation } from "next-i18next";
import { withI18nGSP } from "@/lib/withI18n";
import Image from "next/image";

export default function Home() {
  const { t } = useTranslation(["home", "common", "footer"]);

  return (
    <>
      <Head>
        <title>{t("home:hero.title.line1")} • Gensiyo</title>
        <meta
          name="description"
          content={t(
            "home:hero.subtitle",
            "A Dynamic Cognitive Economic Operating System"
          )}
        />
      </Head>

      <main className="max-w-7xl mx-auto px-4">
        {/* --- Hero Section --- */}
        <section
          className="relative text-center py-20"
          aria-label={t("home:hero.aria")}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900 dark:text-gray-50 mb-6">
            {t("home:hero.title.line1")} <br />
            {t("home:hero.title.line2")}
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            {t("home:hero.subtitle")}
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">
              {t("home:hero.cta.primary")}
            </button>
            <button className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 px-6 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              {t("home:hero.cta.secondary")}
            </button>
          </div>
          <div className="mt-12">
            <Image
              src="/assets/sections/hero-section.jpg"
              alt="Hero background"
              width={1200}
              height={600}
              className="rounded-xl shadow-lg mx-auto"
              priority
            />
          </div>
        </section>

        {/* --- Features Section --- */}
        <section className="py-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Feature 1 */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
              {t("home:features.framework.title")}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t("home:features.framework.desc")}
            </p>
          </div>
          <Image
            src="/assets/sections/cognitive-framework.jpg"
            alt={t("home:features.framework.alt")}
            width={600}
            height={400}
            className="rounded-lg shadow"
          />

          {/* Feature 2 */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
              {t("home:features.assessment.title")}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t("home:features.assessment.desc")}
            </p>
          </div>
          <Image
            src="/assets/sections/mirror-assessment.jpg"
            alt={t("home:features.assessment.alt")}
            width={600}
            height={400}
            className="rounded-lg shadow"
          />
        </section>

        {/* --- Final Banner --- */}
        <section className="py-20 text-center">
          <Image
            src="/assets/sections/final-cat.jpg"
            alt="Final banner"
            width={1000}
            height={400}
            className="rounded-lg shadow mx-auto mb-8"
          />
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg shadow hover:bg-blue-700 transition">
            {t("home:banner.cta")}
          </button>
        </section>
      </main>
    </>
  );
}

// ✅ 关键：告诉 next-i18next 首页要加载 home.json + common.json + footer.json
export const getStaticProps: GetStaticProps = withI18nGSP([
  "home",
  "common",
  "footer",
]);

