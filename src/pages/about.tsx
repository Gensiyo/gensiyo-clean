// src/pages/about.tsx
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "zh", ["about", "common", "footer"])),
    },
  };
};

export default function AboutPage() {
  const { t } = useTranslation(["about", "common", "footer"]);

  return (
    <>
      <Head>
        <title>{t("pageTitle")}</title>
        <meta name="description" content={t("seo.description")!} />
      </Head>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {/* Hero */}
        <section>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {t("hero.heading")}
          </h1>
          <h2 className="mt-2 text-xl md:text-2xl font-semibold text-gray-800">
            {t("hero.subheading")}
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">{t("hero.tagline")}</p>
          <p className="mt-3 text-gray-700 leading-relaxed">{t("hero.context1")}</p>
          <p className="mt-3 text-gray-700 leading-relaxed">{t("hero.context2")}</p>
        </section>

        {/* Philosophy */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900">{t("philosophy.title")}</h2>

          {/* Human–AI Co-Evolution */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900">{t("philosophy.coEvolution.title")}</h3>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-800">
              <li>{t("philosophy.coEvolution.points.0")}</li>
              <li>{t("philosophy.coEvolution.points.1")}</li>
              <li>{t("philosophy.coEvolution.points.2")}</li>
            </ul>
          </div>

          {/* Decentralized Innovation */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900">{t("philosophy.decentralized.title")}</h3>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-800">
              <li>{t("philosophy.decentralized.points.0")}</li>
              <li>{t("philosophy.decentralized.points.1")}</li>
              <li>{t("philosophy.decentralized.points.2")}</li>
            </ul>
          </div>

          {/* Vision of Cognitive Economy */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900">{t("philosophy.cognitiveEconomy.title")}</h3>
            <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-800">
              <li>{t("philosophy.cognitiveEconomy.points.0")}</li>
              <li>{t("philosophy.cognitiveEconomy.points.1")}</li>
              <li>{t("philosophy.cognitiveEconomy.points.2")}</li>
              <li>{t("philosophy.cognitiveEconomy.points.3")}</li>
            </ul>
          </div>
        </section>

        {/* How We Realize */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900">{t("realize.title")}</h2>
          <p className="mt-3 text-gray-800">{t("realize.lead")}</p>
          <ul className="list-disc pl-5 mt-2 space-y-2 text-gray-800">
            <li>{t("realize.points.0")}</li>
            <li>{t("realize.points.1")}</li>
            <li>{t("realize.points.2")}</li>
            <li>{t("realize.points.3")}</li>
            <li>{t("realize.points.4")}</li>
          </ul>
        </section>

        {/* Vision */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900">{t("vision.title")}</h2>
          <p className="mt-3 text-gray-800">{t("vision.p1")}</p>
          <p className="mt-3 text-gray-800">{t("vision.p2")}</p>
        </section>

        {/* Closing */}
        <section className="text-center">
          <p className="text-lg font-semibold text-gray-900">Gensiyo™</p>
          <p className="text-gray-700">{t("closing.slogan")}</p>
        </section>
      </main>
    </>
  );
}

