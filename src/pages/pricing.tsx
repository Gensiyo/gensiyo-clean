// src/pages/pricing.tsx
import Head from "next/head";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

type Tier = {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline?: string;
  cta: string;
  features: string[];
};

function PlanCard({ tier }: { tier: Tier }) {
  return (
    <div className="bg-gray-800 rounded-2xl p-8 shadow-lg text-left">
      <h3 className="text-2xl font-semibold">{tier.name}</h3>
      {tier.tagline && <p className="text-gray-300 mt-1">{tier.tagline}</p>}
      <div className="mt-6">
        <span className="text-4xl font-bold">{tier.price}</span>
        {tier.period && <span className="text-lg text-gray-300 ml-1">{tier.period}</span>}
      </div>
      <ul className="text-gray-300 space-y-2 mt-6">
        {tier.features.map((f, i) => (
          <li key={i}>✓ {f}</li>
        ))}
      </ul>
      <button className="mt-8 w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700">
        {tier.cta}
      </button>
    </div>
  );
}

function CompareTable() {
  const { t } = useTranslation("price");
  const rows = t("compare.rows", { returnObjects: true }) as Array<{
    name: string; alpha: string; beta: string; pro: string; enterprise: string;
  }>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-sm text-gray-300">
            <th className="p-3 font-medium">{t("compare.title", "Feature Comparison")}</th>
            <th className="p-3 font-medium">{t("compare.alpha", "Alpha")}</th>
            <th className="p-3 font-medium">{t("compare.beta", "Beta")}</th>
            <th className="p-3 font-medium">{t("compare.pro", "Pro")}</th>
            <th className="p-3 font-medium">{t("compare.enterprise", "Enterprise")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx} className="border-t border-gray-700 text-gray-200">
              <td className="p-3">{r.name}</td>
              <td className="p-3">{r.alpha}</td>
              <td className="p-3">{r.beta}</td>
              <td className="p-3">{r.pro}</td>
              <td className="p-3">{r.enterprise}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FAQ() {
  const { t } = useTranslation("price");
  const faqTitle = t("faq.title", "FAQ");
  const q1 = t("faq.q1", { returnObjects: true }) as { q: string; a: string };
  const q2 = t("faq.q2", { returnObjects: true }) as { q: string; a: string };

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold mb-6">{faqTitle}</h2>
      <div className="space-y-6 text-gray-200">
        <div>
          <p className="font-medium">{q1.q}</p>
          <p className="text-gray-300 mt-1">{q1.a}</p>
        </div>
        <div>
          <p className="font-medium">{q2.q}</p>
          <p className="text-gray-300 mt-1">{q2.a}</p>
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  const { t } = useTranslation("price");

  // meta / hero
  const metaTitle = t("meta.title", "Pricing");
  const metaDesc = t("meta.description", "Choose a plan that fits your cognitive growth journey.");
  const heroTitle = t("hero.title", "Simple pricing for every stage of cognition");
  const heroSubtitle = t(
    "hero.subtitle",
    "From awareness to team intelligence — start free, grow with Pro, scale with Enterprise."
  );

  // Alpha
  const alpha: Tier = {
    id: "alpha",
    name: t("plans.alpha.name", "Alpha"),
    tagline: t("plans.alpha.tagline", "Awareness (Free)"),
    price: t("plans.alpha.price", "Free"),
    period: t("plans.alpha.period", ""),
    cta: t("plans.alpha.cta", "Start Free"),
    features: t("plans.alpha.features", { returnObjects: true }) as string[],
  };

  // Beta
  const beta: Tier = {
    id: "beta",
    name: t("plans.beta.name", "Beta"),
    tagline: t("plans.beta.tagline", "Starter"),
    price: t("plans.beta.price", "$9"),
    period: t("plans.beta.period", "/mo"),
    cta: t("plans.beta.cta", "Get Starter"),
    features: t("plans.beta.features", { returnObjects: true }) as string[],
  };

  // Pro tiers
  const proLabel = t("plans.pro.tiersLabel", "Pro Tiers");
  const proBasic: Tier = {
    id: "pro-basic",
    name: t("plans.pro.tiers.basic.name", "Pro · Basic"),
    tagline: t("plans.pro.tiers.basic.tagline", "Individual Plus / Small Team"),
    price: t("plans.pro.tiers.basic.price", "$29"),
    period: t("plans.pro.tiers.basic.period", "/mo"),
    cta: t("plans.pro.tiers.basic.cta", "Start Basic"),
    features: t("plans.pro.tiers.basic.features", { returnObjects: true }) as string[],
  };
  const proProfessional: Tier = {
    id: "pro-professional",
    name: t("plans.pro.tiers.professional.name", "Pro · Professional"),
    tagline: t("plans.pro.tiers.professional.tagline", "Growing Teams"),
    price: t("plans.pro.tiers.professional.price", "$79"),
    period: t("plans.pro.tiers.professional.period", "/mo"),
    cta: t("plans.pro.tiers.professional.cta", "Start Professional"),
    features: t("plans.pro.tiers.professional.features", { returnObjects: true }) as string[],
  };
  const proPremium: Tier = {
    id: "pro-premium",
    name: t("plans.pro.tiers.premium.name", "Pro · Premium"),
    tagline: t("plans.pro.tiers.premium.tagline", "Advanced Teams / Department"),
    price: t("plans.pro.tiers.premium.price", "$199"),
    period: t("plans.pro.tiers.premium.period", "/mo"),
    cta: t("plans.pro.tiers.premium.cta", "Start Premium"),
    features: t("plans.pro.tiers.premium.features", { returnObjects: true }) as string[],
  };

  // Enterprise
  const enterprise: Tier = {
    id: "enterprise",
    name: t("plans.enterprise.name", "Enterprise"),
    tagline: t("plans.enterprise.tagline", "Custom"),
    price: t("plans.enterprise.price", "Custom"),
    period: t("plans.enterprise.period", ""),
    cta: t("plans.enterprise.cta", "Talk to Sales"),
    features: t("plans.enterprise.features", { returnObjects: true }) as string[],
  };

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
      </Head>

      {/* 深色背景总容器 */}
      <section className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero */}
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold">{heroTitle}</h1>
            <p className="text-lg text-gray-300 mt-3">{heroSubtitle}</p>
          </header>

          {/* 主计划：Alpha / Beta / Enterprise */}
          <div className="grid md:grid-cols-3 gap-8">
            <PlanCard tier={alpha} />
            <PlanCard tier={beta} />
            <PlanCard tier={enterprise} />
          </div>

          {/* Pro 分档 */}
          <section className="mt-16">
            <h2 className="text-2xl font-semibold mb-6">{proLabel}</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <PlanCard tier={proBasic} />
              <PlanCard tier={proProfessional} />
              <PlanCard tier={proPremium} />
            </div>
          </section>

          {/* 对比表 */}
          <section className="mt-16">
            <CompareTable />
          </section>

          {/* FAQ */}
          <FAQ />
        </div>
      </section>
    </>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale ?? "en", ["common", "price"])),
    },
  };
}

