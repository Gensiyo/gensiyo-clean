// src/pages/about.tsx
import Head from "next/head";
import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "zh", ["about", "common", "footer"])),
  },
});

export default function AboutPage() {
  const { t } = useTranslation(["about", "common", "footer"]);

  // 安全读取数组：如果不是数组则回退为空数组，避免 .map 报错
  const safeArr = (v: unknown) => (Array.isArray(v) ? v as string[] : []);

  const heroHeading = t("about:hero.heading");
  const heroTagline = t("about:hero.tagline");

  const missionP1 = t("about:mission.p1");
  const missionP2 = t("about:mission.p2");

  const coreTitle = t("about:core.title");
  const humanAiTitle = t("about:core.humanAi.title");
  const humanAiPoints = safeArr(t("about:core.humanAi.points", { returnObjects: true }) as unknown);

  const decTitle = t("about:core.decentralized.title");
  const decPoints = safeArr(t("about:core.decentralized.points", { returnObjects: true }) as unknown);

  const cogTitle = t("about:core.cognitiveEconomy.title");
  const cogPoints = safeArr(t("about:core.cognitiveEconomy.points", { returnObjects: true }) as unknown);

  const realizeTitle = t("about:realize.title");
  const realizePoints = safeArr(t("about:realize.points", { returnObjects: true }) as unknown);

  const visionTitle = t("about:vision.title");
  const visionParas = safeArr(t("about:vision.paragraphs", { returnObjects: true }) as unknown);

  const closingLine1 = t("about:closing.line1");
  const closingLine2 = t("about:closing.line2");

  return (
    <>
      <Head>
        <title>{`${heroHeading} • ${t("common:site.title")}`}</title>
        <meta name="description" content={heroTagline} />
      </Head>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Hero */}
        <section className="pb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            {heroHeading}
          </h1>
          <p className="mt-3 text-gray-700">{heroTagline}</p>
        </section>

        {/* Mission */}
        <section className="pb-10 space-y-4">
          <p className="text-gray-800">{missionP1}</p>
          <p className="text-gray-800">{missionP2}</p>
        </section>

        {/* Core Philosophy */}
        <section className="pb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{coreTitle}</h2>

          <h3 className="font-semibold text-gray-900">{humanAiTitle}</h3>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {humanAiPoints.map((p, i) => (
              <li key={`human-ai-${i}`}>{p}</li>
            ))}
          </ul>

          <h3 className="font-semibold text-gray-900 mt-6">{decTitle}</h3>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {decPoints.map((p, i) => (
              <li key={`dec-${i}`}>{p}</li>
            ))}
          </ul>

          <h3 className="font-semibold text-gray-900 mt-6">{cogTitle}</h3>
          <ul className="list-disc pl-5 text-gray-800 space-y-1 mt-2">
            {cogPoints.map((p, i) => (
              <li key={`cog-${i}`}>{p}</li>
            ))}
          </ul>
        </section>

        {/* How We Realize */}
        <section className="pb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{realizeTitle}</h2>
          <ul className="list-disc pl-5 text-gray-800 space-y-1">
            {realizePoints.map((p, i) => (
              <li key={`realize-${i}`}>{p}</li>
            ))}
          </ul>
        </section>

        {/* Vision */}
        <section className="pb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{visionTitle}</h2>
          {visionParas.map((p, i) => (
            <p key={`vision-${i}`} className={`text-gray-800 ${i > 0 ? "mt-3" : ""}`}>
              {p}
            </p>
          ))}
        </section>

        {/* Closing */}
        <section className="pb-16 text-center">
          <p className="text-lg font-semibold text-gray-900">{closingLine1}</p>
          <p className="text-gray-700">{closingLine2}</p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/pricing" className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 text-center">
              {t("about:cta.pricing")}
            </a>
            <a href="/community" className="px-6 py-3 rounded-xl border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 text-center">
              {t("about:cta.community")}
            </a>
            <a href="/contact" className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 text-center">
              {t("about:cta.contact")}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

